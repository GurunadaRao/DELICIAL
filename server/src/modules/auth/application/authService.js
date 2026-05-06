import bcrypt from "bcryptjs";
import { tokenService } from "./tokenService.js";
import { authRepository } from "../infrastructure/authRepository.js";
import { hashValue } from "../../../shared/security/hash.js";
import { authSessionStore } from "./authSessionStore.js";
import { googleAuthService } from "./googleAuthService.js";

export const authService = {
  sanitizeUser(user) {
    return {
      id: String(user.id || user._id),
      name: user.name,
      email: user.email,
      role: user.role,
      authProvider: user.authProvider,
      phone: user.phone || "",
      city: user.city || "",
      address: user.address || "",
      photoURL: user.photoURL || "",
    };
  },

  async signup(payload) {
    const { name, email, password } = payload;

    const existing = await authRepository.findUserByEmail(email);
    if (existing) {
      const error = new Error("User already exists with this email");
      error.status = 409;
      error.code = "USER_EXISTS";
      throw error;
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await authRepository.createLocalUser({
      name,
      email,
      passwordHash,
    });

    const { accessToken, refreshToken, refreshTokenJti } =
      tokenService.issueTokenPair(user);
    const refreshTokenHash = hashValue(refreshToken);

    await authRepository.updateRefreshTokenHash(user._id, refreshTokenHash);
    await authSessionStore.setRefreshSession(user._id, {
      hash: refreshTokenHash,
      jti: refreshTokenJti,
    });
    await authSessionStore.cacheUser(user);

    return {
      user: this.sanitizeUser(user),
      accessToken,
      refreshToken,
    };
  },

  async login(payload) {
    const { email, password } = payload;
    const user = await authRepository.findUserByEmail(email);

    if (!user || !user.passwordHash) {
      const error = new Error("Invalid email or password");
      error.status = 401;
      error.code = "INVALID_CREDENTIALS";
      throw error;
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      const error = new Error("Invalid email or password");
      error.status = 401;
      error.code = "INVALID_CREDENTIALS";
      throw error;
    }

    const { accessToken, refreshToken, refreshTokenJti } =
      tokenService.issueTokenPair(user);
    const refreshTokenHash = hashValue(refreshToken);

    await authRepository.updateRefreshTokenHash(user._id, refreshTokenHash);
    await authSessionStore.setRefreshSession(user._id, {
      hash: refreshTokenHash,
      jti: refreshTokenJti,
    });
    await authSessionStore.cacheUser(user);

    return {
      user: this.sanitizeUser(user),
      accessToken,
      refreshToken,
    };
  },

  async refreshToken(refreshToken) {
    const payload = tokenService.verifyRefreshToken(refreshToken);

    if (payload.typ && payload.typ !== "refresh") {
      const error = new Error("Invalid refresh token");
      error.status = 401;
      error.code = "INVALID_REFRESH_TOKEN";
      throw error;
    }

    const refreshTokenHash = hashValue(refreshToken);
    const redisRefreshSession = await authSessionStore.getRefreshSession(
      payload.sub,
    );
    const redisRefreshTokenHash = redisRefreshSession?.hash || null;

    if (
      redisRefreshSession?.jti &&
      payload.jti &&
      redisRefreshSession.jti !== payload.jti
    ) {
      await authRepository.clearRefreshTokenHash(payload.sub);
      await authSessionStore.clearRefreshTokenHash(payload.sub);
      await authSessionStore.clearUser(payload.sub);

      const error = new Error("Refresh token replay detected");
      error.status = 401;
      error.code = "REFRESH_TOKEN_REPLAY_DETECTED";
      throw error;
    }

    if (redisRefreshTokenHash && redisRefreshTokenHash !== refreshTokenHash) {
      const error = new Error("Invalid refresh token");
      error.status = 401;
      error.code = "INVALID_REFRESH_TOKEN";
      throw error;
    }

    let user = await authSessionStore.getUser(payload.sub);

    if (!redisRefreshTokenHash || !user) {
      const dbUser = await authRepository.findUserById(payload.sub);

      if (!dbUser || !dbUser.refreshTokenHash) {
        const error = new Error("Invalid refresh token");
        error.status = 401;
        error.code = "INVALID_REFRESH_TOKEN";
        throw error;
      }

      if (dbUser.refreshTokenHash !== refreshTokenHash) {
        const error = new Error("Invalid refresh token");
        error.status = 401;
        error.code = "INVALID_REFRESH_TOKEN";
        throw error;
      }

      user = dbUser;
      await authSessionStore.setRefreshSession(payload.sub, {
        hash: refreshTokenHash,
        jti: payload.jti || "",
      });
      await authSessionStore.cacheUser(dbUser);
    }

    const tokens = tokenService.issueTokenPair(user);
    const nextRefreshTokenHash = hashValue(tokens.refreshToken);

    await authRepository.updateRefreshTokenHash(
      payload.sub,
      nextRefreshTokenHash,
    );
    await authSessionStore.setRefreshSession(payload.sub, {
      hash: nextRefreshTokenHash,
      jti: tokens.refreshTokenJti,
    });
    await authSessionStore.cacheUser(user);

    return {
      user: this.sanitizeUser(user),
      ...tokens,
    };
  },

  async me(userId) {
    const cachedUser = await authSessionStore.getUser(userId);
    if (cachedUser) {
      return this.sanitizeUser(cachedUser);
    }

    const user = await authRepository.findUserById(userId);
    if (!user) {
      const error = new Error("User not found");
      error.status = 404;
      error.code = "USER_NOT_FOUND";
      throw error;
    }

    await authSessionStore.cacheUser(user);

    return this.sanitizeUser(user);
  },

  async logout(userId, accessTokenPayload = null) {
    await authRepository.clearRefreshTokenHash(userId);
    await authSessionStore.clearRefreshTokenHash(userId);
    await authSessionStore.clearUser(userId);

    if (accessTokenPayload?.jti && accessTokenPayload?.exp) {
      await authSessionStore.revokeAccessToken(
        accessTokenPayload.jti,
        accessTokenPayload.exp,
      );
    }

    return { message: "Logged out successfully" };
  },

  async updateProfile(userId, payload) {
    const allowed = ["name", "phone", "city", "address", "photoURL"];
    const patch = {};

    for (const key of allowed) {
      if (typeof payload?.[key] !== "undefined") {
        patch[key] = String(payload[key] || "").trim();
      }
    }

    if (patch.name !== undefined && !patch.name) {
      const error = new Error("name is required");
      error.status = 400;
      error.code = "INVALID_PROFILE_NAME";
      throw error;
    }

    const user = await authRepository.updateProfile(userId, patch);
    if (!user) {
      const error = new Error("User not found");
      error.status = 404;
      error.code = "USER_NOT_FOUND";
      throw error;
    }

    await authSessionStore.cacheUser(user);

    return this.sanitizeUser(user);
  },

  async saveFcmToken(userId, fcmToken) {
    const token = String(fcmToken || "").trim();

    if (!token) {
      const error = new Error("fcmToken is required");
      error.status = 400;
      error.code = "INVALID_FCM_TOKEN";
      throw error;
    }

    const user = await authRepository.updateFcmToken(userId, token);
    if (!user) {
      const error = new Error("User not found");
      error.status = 404;
      error.code = "USER_NOT_FOUND";
      throw error;
    }

    await authSessionStore.cacheUser(user);

    return { fcmToken: user.fcmToken || token };
  },

  async googleLogin(firebaseIdToken) {
    const googleProfile =
      await googleAuthService.exchangeFirebaseToken(firebaseIdToken);

    const user = await authRepository.upsertGoogleUser(googleProfile);
    const { accessToken, refreshToken, refreshTokenJti } =
      tokenService.issueTokenPair(user);
    const refreshTokenHash = hashValue(refreshToken);

    await authRepository.updateRefreshTokenHash(user._id, refreshTokenHash);
    await authSessionStore.setRefreshSession(user._id, {
      hash: refreshTokenHash,
      jti: refreshTokenJti,
    });
    await authSessionStore.cacheUser(user);

    return {
      user: this.sanitizeUser(user),
      accessToken,
      refreshToken,
    };
  },
};
