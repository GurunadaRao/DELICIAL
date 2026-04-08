let firebaseAdmin = null;

export const getFirebaseAdmin = async () => {
  if (firebaseAdmin) return firebaseAdmin;

  try {
    const admin = await import("firebase-admin");
    firebaseAdmin = admin.default || admin;
    return firebaseAdmin;
  } catch {
    return null;
  }
};
