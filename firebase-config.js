// Paste your free Firebase Web App config below to enable live two-phone sync.
// Until you paste your config, US automatically runs in Local Mode on your device.
//
// How to get this in 2 minutes (100% free Spark plan):
// 1. Go to https://console.firebase.google.com (sign in with hyfen8ed@gmail.com)
// 2. Create a project (or open your existing one) -> Build -> Firestore Database -> Create database
// 3. Project Settings (gear icon) -> Your apps -> Web (</>) -> Copy the firebaseConfig object below.

export const FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

export function isFirebaseConfigured() {
  return Boolean(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId);
}
