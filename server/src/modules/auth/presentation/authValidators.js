import { fail } from "../../../shared/utils/response.js";

export const validateAuthPayload = (req, res, next) => {
  const allowed = ["/signup", "/login", "/google"];
  if (!allowed.some((path) => req.path.endsWith(path))) {
    return next();
  }

  if (!req.body || typeof req.body !== "object") {
    return fail(res, "INVALID_BODY", "Request body is required", 400);
  }

  return next();
};
