import express from "express";
import { postChatMessage } from "../controllers/index.js";

const router = express.Router();

router.post("/message", postChatMessage);

export default router;
