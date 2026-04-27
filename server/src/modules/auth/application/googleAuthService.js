import { env } from "../../../shared/config/env.js";
import { getFirebaseAuth } from "../../../shared/security/firebaseAdmin.js";

export const googleAuthService = {
  async exchangeFirebaseToken(firebaseIdToken) {
    const auth = await getFirebaseAuth();

    if (!auth) {
      const error = new Error("Google authentication is not configured");
      error.status = 503;
      error.code = "GOOGLE_AUTH_CONFIG_MISSING";
      throw error;
    }

    let decoded;
    try {
      decoded = await auth.verifyIdToken(firebaseIdToken, true);
    } catch (verifyError) {
      if (verifyError?.code === "auth/id-token-revoked") {
        const error = new Error("Google identity token has been revoked");
        error.status = 401;
        error.code = "REVOKED_FIREBASE_TOKEN";
        throw error;
      }

      // Local/dev setups can fail revoked checks when admin credentials are partial.
      try {
        decoded = await auth.verifyIdToken(firebaseIdToken);
      } catch {
        const error = new Error("Invalid Google identity token");
        error.status = 401;
        error.code = "INVALID_FIREBASE_TOKEN";
        throw error;
      }
    }

    const tokenProjectId = String(
      decoded.aud || decoded.firebase?.project_id || "",
    ).trim();
    if (env.firebaseProjectId && tokenProjectId !== env.firebaseProjectId) {
      const error = new Error("Token project mismatch");
      error.status = 401;
      error.code = "INVALID_FIREBASE_PROJECT";
      throw error;
    }

    if (!decoded.email) {
      const error = new Error("Google account email is required");
      error.status = 400;
      error.code = "GOOGLE_EMAIL_REQUIRED";
      throw error;
    }

    return {
      uid: decoded.uid,
      email: decoded.email,
      emailVerified: Boolean(decoded.email_verified),
      name: decoded.name || decoded.email,
      photoURL: decoded.picture || "",
    };
  },
};
