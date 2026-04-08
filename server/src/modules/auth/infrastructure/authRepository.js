export const authRepository = {
  async findUserByEmail(email) {
    return null;
  },
  async upsertGoogleUser(profile) {
    return {
      email: profile.email,
      provider: "google",
    };
  },
};
