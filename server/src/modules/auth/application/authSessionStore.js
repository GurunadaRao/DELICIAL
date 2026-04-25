import { env } from "../../../shared/config/env.js";
import {
  ensureRedisReady,
  isRedisEnabled,
  redisClient,
} from "../../../shared/cache/redisClient.js";

const refreshKey = (userId) => `auth:refresh:${userId}`;
const userKey = (userId) => `auth:user:${userId}`;
const revokedAccessKey = (jti) => `auth:revoked:access:${jti}`;

const clampPositiveInt = (value, fallback) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return fallback;
  }
  return Math.floor(parsed);
};

const parseExpiryToSeconds = (expiry, fallbackSeconds) => {
  if (typeof expiry === "number") {
    return clampPositiveInt(expiry, fallbackSeconds);
  }

  const raw = String(expiry || "")
    .trim()
    .toLowerCase();
  const match = raw.match(/^(\d+)([smhd])?$/);
  if (!match) {
    return fallbackSeconds;
  }

  const value = Number(match[1]);
  const unit = match[2] || "s";
  const multiplier = {
    s: 1,
    m: 60,
    h: 60 * 60,
    d: 60 * 60 * 24,
  }[unit];

  return clampPositiveInt(value * multiplier, fallbackSeconds);
};

const refreshTtlSeconds = parseExpiryToSeconds(
  env.jwtRefreshExpiry,
  7 * 24 * 60 * 60,
);
const userCacheTtlSeconds = clampPositiveInt(env.authUserCacheTtlSeconds, 300);

const normalizeUserSnapshot = (user) => ({
  id: String(user.id || user._id),
  name: user.name || "",
  email: user.email || "",
  role: user.role || "customer",
  authProvider: user.authProvider || "local",
  phone: user.phone || "",
  city: user.city || "",
  address: user.address || "",
  photoURL: user.photoURL || "",
});

const safeRedisCall = async (operation, fallback = null) => {
  ensureRedisReady();

  if (!isRedisEnabled || !redisClient) {
    return fallback;
  }

  try {
    return await operation();
  } catch (error) {
    console.warn(
      "Redis operation failed, using fallback path:",
      error?.message || error,
    );
    return fallback;
  }
};

export const authSessionStore = {
  async setRefreshSession(userId, refreshSession) {
    const payload = {
      hash: String(refreshSession?.hash || ""),
      jti: refreshSession?.jti ? String(refreshSession.jti) : "",
    };

    return safeRedisCall(async () => {
      await redisClient.set(refreshKey(userId), payload, {
        ex: refreshTtlSeconds,
      });
      return true;
    }, false);
  },

  async setRefreshTokenHash(userId, refreshTokenHash) {
    return this.setRefreshSession(userId, {
      hash: refreshTokenHash,
      jti: "",
    });
  },

  async getRefreshSession(userId) {
    return safeRedisCall(async () => {
      const value = await redisClient.get(refreshKey(userId));
      if (!value) {
        return null;
      }

      if (typeof value === "string") {
        return {
          hash: value,
          jti: "",
        };
      }

      if (typeof value === "object") {
        return {
          hash: String(value.hash || ""),
          jti: String(value.jti || ""),
        };
      }

      return null;
    }, null);
  },

  async getRefreshTokenHash(userId) {
    const session = await this.getRefreshSession(userId);
    return session?.hash || null;
  },

  async clearRefreshTokenHash(userId) {
    return safeRedisCall(async () => {
      await redisClient.del(refreshKey(userId));
      return true;
    }, false);
  },

  async cacheUser(user) {
    const snapshot = normalizeUserSnapshot(user);

    return safeRedisCall(async () => {
      await redisClient.set(userKey(snapshot.id), snapshot, {
        ex: userCacheTtlSeconds,
      });
      return snapshot;
    }, snapshot);
  },

  async getUser(userId) {
    return safeRedisCall(async () => {
      const value = await redisClient.get(userKey(userId));
      if (!value || typeof value !== "object") {
        return null;
      }
      return normalizeUserSnapshot(value);
    }, null);
  },

  async clearUser(userId) {
    return safeRedisCall(async () => {
      await redisClient.del(userKey(userId));
      return true;
    }, false);
  },

  async revokeAccessToken(jti, exp) {
    if (!jti || !exp) {
      return false;
    }

    const nowSeconds = Math.floor(Date.now() / 1000);
    const ttl = exp - nowSeconds;

    if (ttl <= 0) {
      return false;
    }

    return safeRedisCall(async () => {
      await redisClient.set(revokedAccessKey(jti), 1, { ex: ttl });
      return true;
    }, false);
  },

  async isAccessTokenRevoked(jti) {
    if (!jti) {
      return false;
    }

    return safeRedisCall(async () => {
      const marker = await redisClient.get(revokedAccessKey(jti));
      return Boolean(marker);
    }, false);
  },
};
