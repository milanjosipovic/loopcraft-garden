/**
 * Firebase Configuration for LoopCraft Garden
 *
 * Fill in your Firebase Web App config from:
 * Firebase Console -> Project Settings -> General -> Your apps -> Web app
 *
 * Leave these blank to run in offline / local-only mode.
 * Remember: real security is enforced server-side by `firestore.rules`,
 * pinned to your exact OWNER_UID!
 */
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAtkoLjJa-Qpn9cllOLUGSdmDC4BzgiO-w",
  authDomain: "loopcraft-garden.firebaseapp.com",
  projectId: "loopcraft-garden",
  storageBucket: "loopcraft-garden.firebasestorage.app",
  messagingSenderId: "29975056492",
  appId: "1:29975056492:web:2a9dbc77e91e1474488849",
};

/**
 * Lock cloud read/write/edit/delete strictly to YOU.
 * Paste your Firebase Auth User UID (and optionally your email) after signing in once.
 * Tip: Sign in via the "Cloud Sync" modal in the app to copy your exact UID in one click!
 */
export const OWNER_UID = "oNEXT18UoRNPZ77Ga4YtmluDq0L2";
export const OWNER_EMAIL = "";

/**
 * Firestore document path storing your complete garden data.
 */
export const GARDEN_COLLECTION = "gardenState";
export const GARDEN_DOC_ID = "owner-garden";
