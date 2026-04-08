import express from "express";
import { googleLogin, login, me, signup } from "./authController.js";
import { validateAuthPayload } from "./authValidators.js";

const router = express.Router();

router.use(validateAuthPayload);
router.post("/signup", signup);
router.post("/login", login);
router.post("/google", googleLogin);
router.get("/me", me);

export default router;
