import express from "express";
import {
  getDashboardStats,
  getOrdersSummary,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  getAllReservations,
  updateReservationStatus
} from "../controllers/adminController.js";
import { requireAuth } from "../../shared/middleware/authMiddleware.js";

const router = express.Router();

/**
 * Admin Dashboard Routes
 * All routes require authentication and admin role
 */

// Dashboard statistics
router.get("/stats", getDashboardStats);

// Orders summary for dashboard
router.get("/orders/summary", getOrdersSummary);

// Orders management
router.get("/orders", getAllOrders);
router.get("/orders/:id", getOrderById);
router.patch("/orders/:id/status", updateOrderStatus);

// Reservations management
router.get("/reservations", getAllReservations);
router.patch("/reservations/:id/status", updateReservationStatus);

export default router;