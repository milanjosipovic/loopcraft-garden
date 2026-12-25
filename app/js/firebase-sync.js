import {
  FIREBASE_CONFIG,
  OWNER_UID,
  OWNER_EMAIL,
  GARDEN_COLLECTION,
  GARDEN_DOC_ID,
} from "./firebase-config.js";

const FB_VERSION = "11.6.0";
const FB_BASE = `https://www.gstatic.com/firebasejs/${FB_VERSION}`;

export function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG &&
      FIREBASE_CONFIG.apiKey &&
      FIREBASE_CONFIG.projectId &&
      FIREBASE_CONFIG.authDomain
  );
}

export function isOwnerConfigured() {
  return Boolean((OWNER_UID && OWNER_UID.trim()) || (OWNER_EMAIL && OWNER_EMAIL.trim()));
}

export function checkIsOwner(user) {
  if (!user) return false;
  const uidSet = OWNER_UID && OWNER_UID.trim();
  const emailSet = OWNER_EMAIL && OWNER_EMAIL.trim().toLowerCase();

  // If neither OWNER_UID nor OWNER_EMAIL is set yet, allow initial login ONLY to reveal UID
  // (Firestore rules still enforce real ownership on the server!)
  if (!uidSet && !emailSet) return true;
  if (uidSet && user.uid !== uidSet) return false;
  if (emailSet && (user.email || "").toLowerCase() !== emailSet) return false;
  return true;
}

/**
 * Owner-only Firebase Auth + Firestore Sync Controller.
 *
 * - Guests NEVER trigger any Firestore read/write/delete.
 * - Non-owner signed-in accounts are blocked from syncing and stay in local-only practice mode.
 * - Owner gets automatic debounced cloud writes, manual push/pull, and full delete capability.
 */
export function createCloudSync({ onStatusChange, onCloudStateLoaded }) {
  let sdk = null;
  let app = null;
  let auth = null;
  let db = null;
  let currentUser = null;
  let isOwnerSession = false;
  let saveTimer = null;

  let status = {
    configured: isFirebaseConfigured(),
    ownerLocked: isOwnerConfigured(),
    state: isFirebaseConfigured() ? "guest" : "unconfigured", // unconfigured | guest | unauthorized | syncing | synced | error
    user: null,
    lastSyncedAt: null,
    error: null,
  };

  function emit(patch) {
    status = { ...status, ...patch };
    onStatusChange?.(status);
  }

  async function ensureSdk() {
    if (!isFirebaseConfigured()) {
      throw new Error("Firebase config is empty. Add your keys to app/js/firebase-config.js.");
    }
    if (sdk) return sdk;

    const [appMod, authMod, fsMod] = await Promise.all([
      import(`${FB_BASE}/firebase-app.js`),
      import(`${FB_BASE}/firebase-auth.js`),
      import(`${FB_BASE}/firebase-firestore.js`),
    ]);

    app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(FIREBASE_CONFIG);
    auth = authMod.getAuth(app);
    db = fsMod.getFirestore(app);
    sdk = { appMod, authMod, fsMod };
    return sdk;
  }

  function getDocRef() {
    return sdk.fsMod.doc(db, GARDEN_COLLECTION, GARDEN_DOC_ID);
  }

  async function init() {
    if (!isFirebaseConfigured()) {
      emit({ configured: false, state: "unconfigured", user: null, error: null });
      return;
    }

    try {
      const { authMod } = await ensureSdk();
      authMod.onAuthStateChanged(auth, async (user) => {
        currentUser = user;
        if (!user) {
          isOwnerSession = false;
          emit({ state: "guest", user: null, error: null });
          return;
        }

        if (!checkIsOwner(user)) {
          isOwnerSession = false;
          emit({
            state: "unauthorized",
            user: { uid: user.uid, email: user.email, displayName: user.displayName },
            error:
              "Signed-in account is not the Garden Owner. Cloud sync is disabled; practicing in local-only mode.",
          });
          return;
        }

        isOwnerSession = true;
        emit({
          state: "syncing",
          user: { uid: user.uid, email: user.email, displayName: user.displayName },
          error: null,
        });
        await pullFromCloud();
      });
    } catch (err) {
      emit({
        state: "error",
        error: `Could not load Firebase SDK (offline or invalid config): ${err.message}`,
      });
    }
  }

  async function signInWithGoogle() {
    const { authMod } = await ensureSdk();
    const provider = new authMod.GoogleAuthProvider();
    await authMod.signInWithPopup(auth, provider);
  }

  async function signInWithEmail(email, password) {
    const { authMod } = await ensureSdk();
    await authMod.signInWithEmailAndPassword(auth, email, password);
  }

  async function signOut() {
    if (!auth || !sdk) return;
    clearTimeout(saveTimer);
    await sdk.authMod.signOut(auth);
    currentUser = null;
    isOwnerSession = false;
    emit({ state: "guest", user: null, error: null });
  }

  async function pullFromCloud() {
    if (!isOwnerSession || !sdk) return null;
    emit({ state: "syncing", error: null });
    try {
      const snap = await sdk.fsMod.getDoc(getDocRef());
      if (snap.exists()) {
        const data = snap.data();
        emit({
          state: "synced",
          lastSyncedAt: data.updatedAt || new Date().toISOString(),
          error: null,
        });
        onCloudStateLoaded?.(data);
        return data;
      } else {
        emit({ state: "synced", lastSyncedAt: null, error: null });
        return null;
      }
    } catch (err) {
      emit({
        state: "error",
        error: formatFirestoreError(err),
      });
      return null;
    }
  }

  async function pushToCloud(gardenState) {
    // Hard guard: NEVER write to Firebase unless authenticated as Owner
    if (!isOwnerSession || !sdk) return false;
    emit({ state: "syncing", error: null });
    try {
      const now = new Date().toISOString();
      const payload = {
        challenges: gardenState.challenges || {},
        superChecklists: gardenState.superChecklists || {},
        superHints: gardenState.superHints || {},
        notes: gardenState.notes || {},
        arenaStreak: gardenState.arenaStreak || 0,
        bestArenaStreak: gardenState.bestArenaStreak || 0,
        theme: document.documentElement.dataset.theme || "light",
        ownerUid: currentUser.uid,
        updatedAt: now,
      };
      await sdk.fsMod.setDoc(getDocRef(), payload, { merge: false });
      emit({ state: "synced", lastSyncedAt: now, error: null });
      return true;
    } catch (err) {
      emit({
        state: "error",
        error: formatFirestoreError(err),
      });
      return false;
    }
  }

  function schedulePush(gardenState, delayMs = 900) {
    if (!isOwnerSession || !sdk) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      pushToCloud(gardenState);
    }, delayMs);
  }

  async function deleteCloudData() {
    if (!isOwnerSession || !sdk) return false;
    clearTimeout(saveTimer);
    emit({ state: "syncing", error: null });
    try {
      await sdk.fsMod.deleteDoc(getDocRef());
      emit({ state: "synced", lastSyncedAt: null, error: null });
      return true;
    } catch (err) {
      emit({
        state: "error",
        error: formatFirestoreError(err),
      });
      return false;
    }
  }

  function formatFirestoreError(err) {
    const code = err?.code || "";
    if (code === "permission-denied" || /permission/i.test(err?.message || "")) {
      return "Firebase denied access (permission-denied). Check that your UID matches firestore.rules!";
    }
    return err?.message || "Unknown Firebase error.";
  }

  return {
    init,
    getStatus: () => status,
    isOwner: () => isOwnerSession,
    signInWithGoogle,
    signInWithEmail,
    signOut,
    pullFromCloud,
    pushToCloud,
    schedulePush,
    deleteCloudData,
  };
}
