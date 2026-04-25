import { env } from "../config/env.js";

let firebaseAdmin = null;
let firebaseApp = null;

const parseServiceAccountFromEnv = () => {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    console.warn(
      "Invalid FIREBASE_SERVICE_ACCOUNT_JSON. Falling back to default credentials.",
      error?.message || error,
    );
    return null;
  }
};

export const getFirebaseAdmin = async () => {
  if (firebaseAdmin) {
    return firebaseAdmin;
  }

  try {
    const adminModule = await import("firebase-admin");
    firebaseAdmin = adminModule.default || adminModule;

    if (!firebaseApp) {
      const existing = firebaseAdmin.apps?.[0];

      if (existing) {
        firebaseApp = existing;
      } else {
        const serviceAccount = parseServiceAccountFromEnv();

        const options = serviceAccount
          ? {
              credential: firebaseAdmin.credential.cert(serviceAccount),
              projectId: env.firebaseProjectId || serviceAccount.project_id,
            }
          : {
              credential: firebaseAdmin.credential.applicationDefault(),
              ...(env.firebaseProjectId
                ? { projectId: env.firebaseProjectId }
                : {}),
            };

        firebaseApp = firebaseAdmin.initializeApp(options);
      }
    }

    return firebaseAdmin;
  } catch (error) {
    console.error(
      "firebase-admin is unavailable or misconfigured.",
      error?.message || error,
    );
    return null;
  }
};

export const getFirebaseAuth = async () => {
  const admin = await getFirebaseAdmin();
  if (!admin) {
    return null;
  }

  return admin.auth();
};
