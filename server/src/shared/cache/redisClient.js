import { Redis } from "@upstash/redis";
import { env } from "../config/env.js";

const hasRedisConfig = Boolean(
  env.upstashRedisRestUrl && env.upstashRedisRestToken,
);

let warnedMissingConfig = false;

export const isRedisEnabled = hasRedisConfig;

export const redisClient = hasRedisConfig
  ? new Redis({
      url: env.upstashRedisRestUrl,
      token: env.upstashRedisRestToken,
    })
  : null;

export const ensureRedisReady = () => {
  if (!hasRedisConfig && !warnedMissingConfig) {
    warnedMissingConfig = true;
    console.warn(
      "Redis is not configured. Falling back to MongoDB-only auth checks.",
    );
  }
};
