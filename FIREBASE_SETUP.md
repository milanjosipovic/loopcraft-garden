# Firebase Setup Guide (Owner-Only Cloud Storage)

LoopCraft Garden uses **Firebase Authentication + Cloud Firestore Security Rules** so that:
- **Only YOU** can read, write, edit, or delete your saved progress, code drafts, Arena streaks, Super Challenge checklists, and Personal Topic Notes in Firebase.
- **Any other visitor** can still use the entire app to practice, with their session staying strictly local in their own browser — **never saved to your Firebase database**.

---

## Step 1: Create a Firebase Project & Web App
1. Go to [Firebase Console](https://console.firebase.google.com/) and create a project (or open your existing one).
2. Click the **Web (`</>`)** icon to register a Web App and copy the `firebaseConfig` object.
3. Paste those keys into `app/js/firebase-config.js`:
   ```js
   export const FIREBASE_CONFIG = {
     apiKey: "...",
     authDomain: "...",
     projectId: "...",
     storageBucket: "...",
     messagingSenderId: "...",
     appId: "...",
   };
   ```

## Step 2: Enable Authentication (Owner Account Only)
1. In Firebase Console → **Build → Authentication → Sign-in method**:
   - Enable **Google** (easiest!) and/or **Email/Password**.
   - If you use **Email/Password**, go to **Users → Add user** and create your single owner account (and avoid exposing any sign-up UI — LoopCraft Garden only has Sign-In, no Sign-Up!).
2. Under **Authentication → Settings → Authorized domains**, make sure `localhost`, `127.0.0.1`, and your production domain (e.g. `your-site.netlify.app`) are listed.

## Step 3: Create Firestore Database & Lock It to Your UID
1. Go to **Build → Firestore Database → Create database** (start in **Production mode**).
2. Open LoopCraft Garden in your browser, click **☁️ Guest Practice** in the top-right, and sign in with your owner account.
3. Click **Copy UID** inside the modal.
4. Paste your exact UID into **BOTH** places:
   - `app/js/firebase-config.js` → `export const OWNER_UID = "PASTE_YOUR_UID_HERE";` (and optionally `OWNER_EMAIL`)
   - `firestore.rules` → replace `"REPLACE_WITH_YOUR_FIREBASE_UID"` with your exact UID.
5. In Firebase Console → **Firestore Database → Rules**, paste the contents of `firestore.rules` and click **Publish**.

---

## Why This Is Truly Secure
- Firebase web config (`apiKey`, `projectId`) is public by design in every browser app — **security comes from `firestore.rules` running on Google's servers**.
- Because `firestore.rules` checks `request.auth != null && request.auth.uid == "YOUR_UID"`, **nobody else** can read, add, edit, or delete your Firestore documents even if they open DevTools or call Firebase APIs directly.
- Meanwhile, guests who visit the app without signing in never trigger a single Firestore request and can practice all 45 challenges + Muscle Memory Arena completely smoothly in local browser mode.
