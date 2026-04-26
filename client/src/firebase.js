import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY ||
    "AIzaSyB4Bix7i3SaaZ0QIY_4DJvZCArOXxNOzes",
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ||
    "delicial-625f2.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "delicial-625f2",
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ||
    "delicial-625f2.firebasestorage.app",
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "479716206182",
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ||
    "1:479716206182:web:5e775d43530c28fe92afa7",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-Q0KWL9XN71",
};

export const firebaseApp = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(firebaseApp);
export const firebaseDb = getFirestore(firebaseApp);
export const googleAuthProvider = new GoogleAuthProvider();

export default firebaseApp;
