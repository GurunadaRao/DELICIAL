import rateLimit from "express-rate-limit";

export const createRateLimiter = ({ windowMs, limit, code, message }) => {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      error: { code, message },
    },
  });
};
