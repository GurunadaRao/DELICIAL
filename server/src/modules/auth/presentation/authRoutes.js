import express from "express";
import {
  googleLogin,
  login,
  logout,
  me,
  refresh,
  saveFcmToken,
  signup,
  updateMe,
} from "./authController.js";
import { validateAuthPayload } from "./authValidators.js";
import { requireAuth } from "../../../shared/middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", validateAuthPayload, signup);
router.post("/login", validateAuthPayload, login);
router.post("/google", validateAuthPayload, googleLogin);
router.post("/refresh", validateAuthPayload, refresh);
router.post("/fcm-token", requireAuth, saveFcmToken);
router.get("/me", requireAuth, me);
router.patch("/me", requireAuth, updateMe);
router.post("/logout", requireAuth, logout);

export default router;
