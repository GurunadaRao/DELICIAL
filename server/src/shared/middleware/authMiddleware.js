import { fail } from "../utils/response.js";

export const requireAuth = (req, res, next) => {
  return fail(
    res,
    "AUTH_NOT_IMPLEMENTED",
    "Auth middleware will be enabled in Phase 2",
    501,
  );
};

export const requireRole = () => {
  return (req, res, next) => {
    return fail(
      res,
      "ROLE_NOT_IMPLEMENTED",
      "Role middleware will be enabled in Phase 2",
      501,
    );
  };
};
