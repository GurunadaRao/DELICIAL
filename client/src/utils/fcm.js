import {
  getMessaging,
  getToken,
  isSupported,
  onMessage,
} from "firebase/messaging";
import { firebaseApp } from "./firebaseClient";

let messagingInstance = null;

const getMessagingInstance = async () => {
  if (!(await isSupported())) {
    return null;
  }

  if (!messagingInstance) {
    messagingInstance = getMessaging(firebaseApp);
  }

  return messagingInstance;
};

export const requestFcmRegistrationToken = async (vapidKey) => {
  const normalizedVapidKey = String(vapidKey || "").trim();

  if (!normalizedVapidKey) {
    throw new Error("VAPID key is required");
  }

  if (!("serviceWorker" in navigator)) {
    throw new Error("Service workers are not supported in this browser");
  }

  if (!("Notification" in window)) {
    throw new Error("Notifications are not supported in this browser");
  }

  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    throw new Error("Notification permission was not granted");
  }

  const serviceWorkerRegistration = await navigator.serviceWorker.register(
    "/firebase-messaging-sw.js",
  );

  const readyRegistration = await navigator.serviceWorker.ready;
  const activeServiceWorkerRegistration =
    serviceWorkerRegistration.active || readyRegistration.active
      ? readyRegistration
      : serviceWorkerRegistration;

  const messaging = await getMessagingInstance();

  if (!messaging) {
    throw new Error("Firebase Messaging is not supported in this browser");
  }

  const token = await getToken(messaging, {
    vapidKey: normalizedVapidKey,
    serviceWorkerRegistration: activeServiceWorkerRegistration,
  });

  if (!token) {
    throw new Error("Unable to generate an FCM registration token");
  }

  return token;
};

export const subscribeToForegroundFcmMessages = async (handler) => {
  const messaging = await getMessagingInstance();

  if (!messaging || typeof handler !== "function") {
    return () => {};
  }

  return onMessage(messaging, (payload) => handler(payload));
};
