import { AuthUser } from "./authUserModel.js";

export const authRepository = {
  async findUserByEmail(email) {
    return AuthUser.findOne({ email: String(email).toLowerCase() });
  },

  async findUserById(id) {
    return AuthUser.findById(id);
  },

  async createLocalUser({ name, email, passwordHash }) {
    return AuthUser.create({
      name,
      email: String(email).toLowerCase(),
      passwordHash,
      authProvider: "local",
    });
  },

  async updateRefreshTokenHash(userId, refreshTokenHash) {
    return AuthUser.findByIdAndUpdate(
      userId,
      {
        refreshTokenHash,
        lastLoginAt: new Date(),
      },
      { new: true },
    );
  },

  async clearRefreshTokenHash(userId) {
    return AuthUser.findByIdAndUpdate(
      userId,
      {
        refreshTokenHash: null,
      },
      { new: true },
    );
  },

  async updateProfile(userId, profilePatch) {
    return AuthUser.findByIdAndUpdate(userId, profilePatch, { new: true });
  },

  async updateFcmToken(userId, fcmToken) {
    return AuthUser.findByIdAndUpdate(
      userId,
      {
        fcmToken: String(fcmToken || "").trim(),
      },
      { new: true },
    );
  },

  async upsertGoogleUser(profile) {
    return AuthUser.findOneAndUpdate(
      { email: String(profile.email).toLowerCase() },
      {
        $set: {
          name: profile.name || "Google User",
          authProvider: "google",
          photoURL: profile.photoURL || "",
          lastLoginAt: new Date(),
        },
        $setOnInsert: {
          passwordHash: null,
          role: "customer",
        },
      },
      {
        new: true,
        upsert: true,
      },
    );
  },
};
