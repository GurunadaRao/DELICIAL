import express from "express";
import {
  addCartItem,
  getCart,
  removeCartItem,
  updateCartItem,
} from "../controllers/cartController.js";
import { requireAuth } from "../../shared/middleware/authMiddleware.js";

const router = express.Router();

router.get("/", requireAuth, getCart);
router.post("/items", requireAuth, addCartItem);
router.patch("/items/:itemId", requireAuth, updateCartItem);
router.delete("/items/:itemId", requireAuth, removeCartItem);

export default router;
