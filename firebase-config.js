// Firebase Web App configuration for US — Unified Source (us.hyfen8ed.com)

export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAtRhhxYpZApSyfKSbVqs7MNto6jLzcbP4",
  authDomain: "ushyfen8edcom.firebaseapp.com",
  databaseURL: "https://ushyfen8edcom-default-rtdb.firebaseio.com",
  projectId: "ushyfen8edcom",
  storageBucket: "ushyfen8edcom.firebasestorage.app",
  messagingSenderId: "502327644411",
  appId: "1:502327644411:web:c4261b24bbadcddd0f605e",
  measurementId: "G-5QC7XRP3XY"
};

export function isFirebaseConfigured() {
  return Boolean(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId && FIREBASE_CONFIG.databaseURL);
}
