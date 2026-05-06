import { logger } from "../utils/logger.js";

export const errorMiddleware = (err, req, res, next) => {
  logger.error("request_error", {
    requestId: req.requestId,
    method: req.method,
    path: req.path,
    errorName: err.name,
    errorCode: err.code || null,
    message: err.message,
  });

  return res.status(err.status || 500).json({
    success: false,
    error: {
      code: err.code || "INTERNAL_SERVER_ERROR",
      message: err.message || "Internal Server Error",
      requestId: req.requestId,
    },
  });
};
