import express from "express";
import {
  cancelReservation,
  createReservation,
  getMyReservations,
} from "../controllers/reservationController.js";
import { requireAuth } from "../../shared/middleware/authMiddleware.js";

const router = express.Router();

router.post("/", requireAuth, createReservation);
router.get("/my", requireAuth, getMyReservations);
router.patch("/:id/cancel", requireAuth, cancelReservation);

export default router;
