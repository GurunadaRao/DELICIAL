import { authService } from "../application/authService.js";
import { fail, ok } from "../../../shared/utils/response.js";

export const signup = async (req, res) => {
  const result = await authService.signup(req.body);
  return ok(res, result, 501);
};

export const login = async (req, res) => {
  const result = await authService.login(req.body);
  return ok(res, result, 501);
};

export const googleLogin = async (req, res) => {
  const firebaseToken = req.body?.idToken;
  if (!firebaseToken) {
    return fail(res, "MISSING_FIREBASE_TOKEN", "idToken is required", 400);
  }

  const result = await authService.googleLogin(firebaseToken);
  return ok(res, result, 501);
};

export const me = async (req, res) => {
  return ok(
    res,
    {
      message: "Authenticated profile endpoint will be implemented in Phase 2",
    },
    501,
  );
};
