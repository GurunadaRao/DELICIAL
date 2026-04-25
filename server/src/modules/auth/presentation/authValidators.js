import { fail } from "../../../shared/utils/response.js";

export const validateAuthPayload = (req, res, next) => {
  if (!req.body || typeof req.body !== "object") {
    return fail(res, "INVALID_BODY", "Request body is required", 400);
  }

  if (req.path.endsWith("/signup")) {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return fail(
        res,
        "INVALID_SIGNUP_PAYLOAD",
        "name, email, and password are required",
        400,
      );
    }
    if (String(password).length < 6) {
      return fail(
        res,
        "WEAK_PASSWORD",
        "Password must be at least 6 characters",
        400,
      );
    }
  }

  if (req.path.endsWith("/login")) {
    const { email, password } = req.body;
    if (!email || !password) {
      return fail(
        res,
        "INVALID_LOGIN_PAYLOAD",
        "email and password are required",
        400,
      );
    }
  }

  if (req.path.endsWith("/refresh")) {
    if (!req.body.refreshToken) {
      return fail(
        res,
        "INVALID_REFRESH_PAYLOAD",
        "refreshToken is required",
        400,
      );
    }
  }

  if (req.path.endsWith("/google") && !req.body.idToken) {
    return fail(res, "MISSING_FIREBASE_TOKEN", "idToken is required", 400);
  }

  return next();
};
