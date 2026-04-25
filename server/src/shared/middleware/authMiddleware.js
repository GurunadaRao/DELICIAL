import { fail } from "../utils/response.js";
import { tokenService } from "../../modules/auth/application/tokenService.js";
import { authRepository } from "../../modules/auth/infrastructure/authRepository.js";
import { authSessionStore } from "../../modules/auth/application/authSessionStore.js";

export const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : null;

    if (!token) {
      return fail(
        res,
        "AUTH_TOKEN_MISSING",
        "Authorization token is required",
        401,
      );
    }

    const payload = tokenService.verifyAccessToken(token);

    if (payload.typ && payload.typ !== "access") {
      return fail(res, "AUTH_INVALID_TOKEN_TYPE", "Invalid token type", 401);
    }

    if (await authSessionStore.isAccessTokenRevoked(payload.jti)) {
      return fail(res, "AUTH_REVOKED_TOKEN", "Token has been revoked", 401);
    }

    const cachedUser = await authSessionStore.getUser(payload.sub);

    if (cachedUser) {
      req.user = {
        id: String(cachedUser.id),
        role: cachedUser.role,
        email: cachedUser.email,
      };
      req.auth = { token, payload };

      return next();
    }

    const user = await authRepository.findUserById(payload.sub);

    if (!user) {
      return fail(res, "AUTH_USER_NOT_FOUND", "User not found", 401);
    }

    req.user = {
      id: String(user._id),
      role: user.role,
      email: user.email,
    };
    req.auth = { token, payload };

    await authSessionStore.cacheUser(user);

    return next();
  } catch (error) {
    return fail(res, "AUTH_INVALID_TOKEN", "Invalid or expired token", 401);
  }
};

export const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return fail(res, "AUTH_REQUIRED", "Authentication is required", 401);
    }

    if (!allowedRoles.includes(req.user.role)) {
      return fail(res, "FORBIDDEN", "Insufficient permissions", 403);
    }

    return next();
  };
};
