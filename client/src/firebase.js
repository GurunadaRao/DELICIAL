// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDmC2Fcj_8ePtP3Wqkj6RgJzTcy4RMK4QE",
  authDomain: "delicial-c5a16.firebaseapp.com",
  projectId: "delicial-c5a16",
  storageBucket: "delicial-c5a16.firebasestorage.app",
  messagingSenderId: "714873418800",
  appId: "1:714873418800:web:066378d5cc4eda3ee3a9f5",
  measurementId: "G-JTXYR6QZVS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);