// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDv9x7bXIaMJ1rdlBbaQrFqSmtWmhPEtrk",
  authDomain: "delicial-5a1f0.firebaseapp.com",
  projectId: "delicial-5a1f0",
  storageBucket: "delicial-5a1f0.firebasestorage.app",
  messagingSenderId: "862931410572",
  appId: "1:862931410572:web:0624881a010cf86a92a5a9",
  measurementId: "G-ZN66B1M0YX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);