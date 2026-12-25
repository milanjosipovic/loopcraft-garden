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
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
};

/**
 * Lock cloud read/write/edit/delete strictly to YOU.
 * Paste your Firebase Auth User UID (and optionally your email) after signing in once.
 * Tip: Sign in via the "Cloud Sync" modal in the app to copy your exact UID in one click!
 */
export const OWNER_UID = "";
export const OWNER_EMAIL = "";

/**
 * Firestore document path storing your complete garden data.
 */
export const GARDEN_COLLECTION = "gardenState";
export const GARDEN_DOC_ID = "owner-garden";
