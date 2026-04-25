import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { firebaseDb } from "../firebase";

export const syncGoogleUserToFirestore = async (user) => {
  if (!user?.uid) {
    throw new Error("Invalid Firebase user for sync");
  }

  const userRef = doc(firebaseDb, "users", user.uid);

  try {
    await setDoc(
      userRef,
      {
        uid: user.uid,
        email: user.email || "",
        displayName: user.displayName || "",
        photoURL: user.photoURL || "",
        provider: "google",
        emailVerified: Boolean(user.emailVerified),
        createdAt: user.metadata?.creationTime || new Date().toISOString(),
        lastLoginAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );
  } catch (error) {
    // Firestore rules can be stricter in some environments; don't block login.
    console.warn("Firestore user sync skipped:", error?.message || error);
  }
};
