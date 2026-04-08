export const errorMiddleware = (err, req, res, next) => {
  console.error("Error:", err);
  return res.status(err.status || 500).json({
    success: false,
    error: {
      code: err.code || "INTERNAL_SERVER_ERROR",
      message: err.message || "Internal Server Error",
      requestId: req.requestId,
    },
  });
};
