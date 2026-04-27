import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const getRequiredFirebaseEnv = (key) => {
  const value = String(import.meta.env[key] || "").trim();

  if (!value) {
    throw new Error(`Missing required Firebase env var: ${key}`);
  }

  return value;
};

const firebaseConfig = {
  apiKey: getRequiredFirebaseEnv("VITE_FIREBASE_API_KEY"),
  authDomain: getRequiredFirebaseEnv("VITE_FIREBASE_AUTH_DOMAIN"),
  projectId: getRequiredFirebaseEnv("VITE_FIREBASE_PROJECT_ID"),
  storageBucket: getRequiredFirebaseEnv("VITE_FIREBASE_STORAGE_BUCKET"),
  messagingSenderId: getRequiredFirebaseEnv(
    "VITE_FIREBASE_MESSAGING_SENDER_ID",
  ),
  appId: getRequiredFirebaseEnv("VITE_FIREBASE_APP_ID"),
  measurementId: getRequiredFirebaseEnv("VITE_FIREBASE_MEASUREMENT_ID"),
};

export const firebaseApp = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(firebaseApp);
export const firebaseDb = getFirestore(firebaseApp);
export const googleAuthProvider = new GoogleAuthProvider();
