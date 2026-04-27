import dotenv from "dotenv";

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 3000),
  mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017/delicial",
  jwtSecret: process.env.JWT_SECRET || "change-me",
  jwtRefreshSecret:
    process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET || "change-me",
  jwtAccessExpiry: process.env.JWT_ACCESS_EXPIRY || "15m",
  jwtRefreshExpiry: process.env.JWT_REFRESH_EXPIRY || "7d",
  upstashRedisRestUrl:
    process.env.UPSTASH_REDIS_REST_URL || process.env.REDIS_URL || "",
  upstashRedisRestToken:
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.REDIS_TOKEN || "",
  authUserCacheTtlSeconds: Number(
    process.env.AUTH_USER_CACHE_TTL_SECONDS || 300,
  ),
  firebaseProjectId: String(process.env.FIREBASE_PROJECT_ID || "").trim(),
};
