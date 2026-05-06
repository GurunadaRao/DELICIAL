/* eslint-disable no-undef */
importScripts(
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-app-compat.js",
);
importScripts(
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-messaging-compat.js",
);

firebase.initializeApp({
  apiKey: "AIzaSyAjdMDsv0w3isSY7JuqlKVrv9n4TuZSZL0",
  authDomain: "delicial-5d7a0.firebaseapp.com",
  projectId: "delicial-5d7a0",
  storageBucket: "delicial-5d7a0.firebasestorage.app",
  messagingSenderId: "1091287370596",
  appId: "1:1091287370596:web:7900555cec5578e5400871",
  measurementId: "G-ZKMCDP8MF7",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload?.notification?.title || "Delicial notification";
  const options = {
    body: payload?.notification?.body || "You have a new message.",
    icon: "/logo.png",
  };

  self.registration.showNotification(title, options);
});
