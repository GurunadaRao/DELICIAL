import { authRepository } from "../infrastructure/authRepository.js";

export const googleAuthService = {
  async exchangeFirebaseToken(firebaseIdToken) {
    return authRepository.upsertGoogleUser({
      email: "phase2-google-user@placeholder.local",
      firebaseIdToken,
    });
  },
};
