import { authService } from "../application/authService.js";
import { fail, ok } from "../../../shared/utils/response.js";

export const signup = async (req, res) => {
  try {
    const result = await authService.signup(req.body);
    return ok(res, result, 201);
  } catch (error) {
    return fail(
      res,
      error.code || "SIGNUP_FAILED",
      error.message || "Unable to signup",
      error.status || 500,
    );
  }
};

export const login = async (req, res) => {
  try {
    const result = await authService.login(req.body);
    return ok(res, result, 200);
  } catch (error) {
    return fail(
      res,
      error.code || "LOGIN_FAILED",
      error.message || "Unable to login",
      error.status || 500,
    );
  }
};

export const googleLogin = async (req, res) => {
  const firebaseToken = req.body?.idToken;
  if (!firebaseToken) {
    return fail(res, "MISSING_FIREBASE_TOKEN", "idToken is required", 400);
  }

  try {
    const result = await authService.googleLogin(firebaseToken);
    return ok(res, result, 200);
  } catch (error) {
    return fail(
      res,
      error.code || "GOOGLE_LOGIN_FAILED",
      error.message || "Unable to login with Google",
      error.status || 500,
    );
  }
};

export const refresh = async (req, res) => {
  try {
    const token = req.body?.refreshToken;
    if (!token) {
      return fail(
        res,
        "MISSING_REFRESH_TOKEN",
        "refreshToken is required",
        400,
      );
    }

    const result = await authService.refreshToken(token);
    return ok(res, result, 200);
  } catch (error) {
    return fail(
      res,
      error.code || "REFRESH_FAILED",
      error.message || "Unable to refresh token",
      error.status || 500,
    );
  }
};

export const me = async (req, res) => {
  try {
    const result = await authService.me(req.user.id);
    return ok(res, result, 200);
  } catch (error) {
    return fail(
      res,
      error.code || "ME_FAILED",
      error.message || "Unable to fetch profile",
      error.status || 500,
    );
  }
};

export const updateMe = async (req, res) => {
  try {
    const result = await authService.updateProfile(req.user.id, req.body);
    return ok(res, result, 200);
  } catch (error) {
    return fail(
      res,
      error.code || "PROFILE_UPDATE_FAILED",
      error.message || "Unable to update profile",
      error.status || 500,
    );
  }
};

export const saveFcmToken = async (req, res) => {
  try {
    const result = await authService.saveFcmToken(
      req.user.id,
      req.body?.fcmToken,
    );
    return ok(res, result, 200);
  } catch (error) {
    return fail(
      res,
      error.code || "FCM_TOKEN_SAVE_FAILED",
      error.message || "Unable to save FCM token",
      error.status || 500,
    );
  }
};

export const logout = async (req, res) => {
  try {
    const result = await authService.logout(req.user.id, req.auth?.payload);
    return ok(res, result, 200);
  } catch (error) {
    return fail(
      res,
      error.code || "LOGOUT_FAILED",
      error.message || "Unable to logout",
      error.status || 500,
    );
  }
};
