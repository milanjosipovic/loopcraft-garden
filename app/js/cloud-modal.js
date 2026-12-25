function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Renders the Owner-Only Firebase Cloud Sync & Authentication Modal.
 */
export function createCloudModal({
  modalEl,
  cloudSync,
  getGardenState,
  onAfterDeleteCloud,
  showToast,
}) {
  let isOpen = false;
  let busy = false;
  let formError = null;

  function open() {
    isOpen = true;
    formError = null;
    modalEl.classList.add("open");
    modalEl.setAttribute("aria-hidden", "false");
    render();
  }

  function close() {
    isOpen = false;
    modalEl.classList.remove("open");
    modalEl.setAttribute("aria-hidden", "true");
  }

  function render() {
    if (!isOpen) return;
    const status = cloudSync.getStatus();
    const errorMsg = formError || status.error;

    let bodyHtml = "";

    if (!status.configured) {
      bodyHtml = `
        <div class="cloud-notice info">
          <strong>🌿 Local-Only Mode (Firebase Not Configured Yet)</strong>
          <p>
            Everyone can practice freely in their browser right now. To enable private Firebase Cloud Storage locked exclusively to you:
          </p>
        </div>
        <ol class="cloud-steps">
          <li>Create a Firebase project and enable <strong>Authentication</strong> (Google or Email/Password) + <strong>Cloud Firestore</strong>.</li>
          <li>Paste your Firebase Web App keys into <code>app/js/firebase-config.js</code>.</li>
          <li>Sign in once from this modal and copy your <strong>Firebase UID</strong>.</li>
          <li>Paste your UID into <code>OWNER_UID</code> (in <code>firebase-config.js</code>) AND into <code>firestore.rules</code>, then publish the rules in Firebase Console.</li>
        </ol>
        <p class="cloud-footnote">
          See <code>FIREBASE_SETUP.md</code> in the project root for the complete step-by-step walkthrough.
        </p>
      `;
    } else if (status.state === "guest") {
      bodyHtml = `
        <div class="cloud-notice info">
          <strong>🌱 Guest Practice Mode (Local Browser Only)</strong>
          <p>
            You can solve all drills, DOM challenges, and Arena reps freely. Guest progress stays strictly in your own browser and is <strong>never written to Firebase</strong>.
          </p>
        </div>

        <div class="cloud-divider"><span>Garden Owner Sign-In</span></div>

        ${errorMsg ? `<div class="cloud-notice error">${escapeHtml(errorMsg)}</div>` : ""}

        <button class="primary-btn full-width" id="fb-google-btn" type="button" ${busy ? "disabled" : ""}>
          Sign in with Google (Owner Only)
        </button>

        <form class="cloud-form" id="fb-email-form">
          <label>
            <span>Owner Email</span>
            <input type="email" id="fb-email" required placeholder="you@example.com" autocomplete="email" />
          </label>
          <label>
            <span>Password</span>
            <input type="password" id="fb-password" required placeholder="••••••••" autocomplete="current-password" />
          </label>
          <button class="secondary-btn full-width" type="submit" ${busy ? "disabled" : ""}>
            Sign in with Email &amp; Password
          </button>
        </form>
      `;
    } else if (status.state === "unauthorized") {
      bodyHtml = `
        <div class="cloud-notice error">
          <strong>🔒 Owner-Only Cloud Storage</strong>
          <p>
            Signed in as <code>${escapeHtml(status.user?.email || status.user?.uid)}</code>, which is not the configured Garden Owner. Cloud read, write, edit, and delete are disabled — you can still practice locally!
          </p>
        </div>
        <button class="secondary-btn full-width" id="fb-signout-btn" type="button">Sign Out &amp; Return to Guest Mode</button>
      `;
    } else {
      const syncedLabel = status.lastSyncedAt
        ? new Date(status.lastSyncedAt).toLocaleString()
        : "Not synced yet (click Push to Cloud)";
      const lockWarning = !status.ownerLocked
        ? `<div class="cloud-notice warn">
             <strong>⚠️ Action Needed: Lock Your Owner UID</strong>
             <p>Copy your UID below and paste it into <code>OWNER_UID</code> in <code>app/js/firebase-config.js</code> AND into <code>firestore.rules</code> so nobody else can access your database.</p>
           </div>`
        : "";

      bodyHtml = `
        <div class="cloud-notice success">
          <strong>🌲 Signed in as Garden Owner</strong>
          <p>${escapeHtml(status.user?.email || "Authenticated Owner")} • Status: <strong>${escapeHtml(status.state)}</strong></p>
          <p class="sync-time">Last cloud sync: ${escapeHtml(syncedLabel)}</p>
        </div>

        ${lockWarning}
        ${errorMsg ? `<div class="cloud-notice error">${escapeHtml(errorMsg)}</div>` : ""}

        <div class="uid-box">
          <div>
            <span class="uid-label">Your Firebase UID</span>
            <code class="uid-val">${escapeHtml(status.user?.uid || "")}</code>
          </div>
          <button class="ghost-btn" id="fb-copy-uid-btn" type="button">Copy UID</button>
        </div>

        <div class="cloud-btn-grid">
          <button class="primary-btn" id="fb-push-btn" type="button" ${busy ? "disabled" : ""}>↑ Push Local to Firebase</button>
          <button class="secondary-btn" id="fb-pull-btn" type="button" ${busy ? "disabled" : ""}>↓ Pull from Firebase</button>
        </div>

        <div class="cloud-danger-row">
          <button class="ghost-btn danger-outline" id="fb-delete-cloud-btn" type="button" ${busy ? "disabled" : ""}>🗑 Delete Cloud Data</button>
          <button class="ghost-btn" id="fb-signout-btn" type="button">Sign Out</button>
        </div>
      `;
    }

    modalEl.innerHTML = `
      <div class="cloud-dialog" role="dialog" aria-modal="true" aria-labelledby="cloud-modal-title">
        <div class="cloud-dialog-head">
          <div>
            <h3 id="cloud-modal-title">☁️ Firebase Cloud Garden</h3>
            <p class="cloud-sub">Private owner storage • Local-only practice for guests</p>
          </div>
          <button class="icon-btn" id="cloud-close-btn" type="button" aria-label="Close">✕</button>
        </div>
        <div class="cloud-dialog-body">
          ${bodyHtml}
        </div>
      </div>
    `;

    modalEl.querySelector("#cloud-close-btn").addEventListener("click", close);

    const googleBtn = modalEl.querySelector("#fb-google-btn");
    if (googleBtn) {
      googleBtn.addEventListener("click", async () => {
        busy = true;
        formError = null;
        render();
        try {
          await cloudSync.signInWithGoogle();
          showToast("Signed in to Firebase!");
        } catch (err) {
          formError = err?.message || "Google sign-in failed.";
        } finally {
          busy = false;
          render();
        }
      });
    }

    const emailForm = modalEl.querySelector("#fb-email-form");
    if (emailForm) {
      emailForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = modalEl.querySelector("#fb-email").value.trim();
        const password = modalEl.querySelector("#fb-password").value;
        busy = true;
        formError = null;
        render();
        try {
          await cloudSync.signInWithEmail(email, password);
          showToast("Signed in to Firebase!");
        } catch (err) {
          formError = err?.message || "Email sign-in failed.";
        } finally {
          busy = false;
          render();
        }
      });
    }

    const copyUidBtn = modalEl.querySelector("#fb-copy-uid-btn");
    if (copyUidBtn) {
      copyUidBtn.addEventListener("click", () => {
        const uid = status.user?.uid || "";
        navigator.clipboard
          ?.writeText(uid)
          .then(() => showToast("Firebase UID copied! Paste into firestore.rules & firebase-config.js."))
          .catch(() => showToast("Could not copy UID automatically."));
      });
    }

    const pushBtn = modalEl.querySelector("#fb-push-btn");
    if (pushBtn) {
      pushBtn.addEventListener("click", async () => {
        busy = true;
        formError = null;
        render();
        const ok = await cloudSync.pushToCloud(getGardenState());
        busy = false;
        if (ok) showToast("☁️ Garden saved to Firebase!");
        render();
      });
    }

    const pullBtn = modalEl.querySelector("#fb-pull-btn");
    if (pullBtn) {
      pullBtn.addEventListener("click", async () => {
        busy = true;
        formError = null;
        render();
        const data = await cloudSync.pullFromCloud();
        busy = false;
        showToast(data ? "☁️ Loaded latest garden from Firebase!" : "No cloud snapshot found yet.");
        render();
      });
    }

    const delBtn = modalEl.querySelector("#fb-delete-cloud-btn");
    if (delBtn) {
      delBtn.addEventListener("click", async () => {
        if (!confirm("Permanently delete your saved garden document from Firebase Firestore?")) return;
        busy = true;
        formError = null;
        render();
        const ok = await cloudSync.deleteCloudData();
        busy = false;
        if (ok) {
          showToast("Cloud data deleted from Firebase.");
          onAfterDeleteCloud?.();
        }
        render();
      });
    }

    const signOutBtn = modalEl.querySelector("#fb-signout-btn");
    if (signOutBtn) {
      signOutBtn.addEventListener("click", async () => {
        await cloudSync.signOut();
        showToast("Signed out — now in Guest Practice Mode.");
        render();
      });
    }
  }

  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) close();
  });

  return { open, close, render };
}
