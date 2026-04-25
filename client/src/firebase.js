import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY ||
    "AIzaSyDv9x7bXIaMJ1rdlBbaQrFqSmtWmhPEtrk",
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ||
    "delicial-5a1f0.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "delicial-5a1f0",
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ||
    "delicial-5a1f0.firebasestorage.app",
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "862931410572",
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ||
    "1:862931410572:web:0624881a010cf86a92a5a9",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-ZN66B1M0YX",
};

export const firebaseApp = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(firebaseApp);
export const firebaseDb = getFirestore(firebaseApp);
export const googleAuthProvider = new GoogleAuthProvider();

export default firebaseApp;
