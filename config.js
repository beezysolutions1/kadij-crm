/*
  KADIJ Ledger: Firebase settings.

  Paste the "firebaseConfig" values from your Firebase project here
  (Firebase console > Project settings > General > Your apps > Web app > SDK setup and configuration > Config).

  While apiKey still says PASTE_..., the app runs in preview mode and saves nothing.
  These values are not secret: Firebase relies on sign-in and firestore.rules to protect the data.
*/
window.KADIJ_FIREBASE = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};
