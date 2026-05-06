import Order from "../../../models/orderModel.js";
import { authRepository } from "../../modules/auth/infrastructure/authRepository.js";
import { sendOrderPlacedPush } from "../../shared/notifications/fcmService.js";
import { fail, ok } from "../../shared/utils/response.js";

export const createOrder = async (req, res) => {
  const {
    totalAmount,
    paymentMethod,
    paymentStatus,
    orderItems,
    deliveryAddress,
  } = req.body || {};

  if (!Array.isArray(orderItems) || orderItems.length === 0) {
    return fail(res, "INVALID_ORDER_ITEMS", "orderItems are required", 400);
  }

  if (!Number.isFinite(Number(totalAmount)) || Number(totalAmount) < 0) {
    return fail(res, "INVALID_ORDER_TOTAL", "totalAmount must be valid", 400);
  }

  try {
    const order = await Order.create({
      userId: req.user.id,
      totalAmount: Number(totalAmount),
      paymentMethod: paymentMethod === "online" ? "online" : "cod",
      paymentStatus:
        paymentStatus || (paymentMethod === "online" ? "Paid" : "Pending"),
      orderItems,
      deliveryAddress: deliveryAddress || {},
    });

    const user = await authRepository.findUserById(req.user.id);
    await sendOrderPlacedPush({
      token: user?.fcmToken || "",
      orderId: String(order._id),
      totalAmount: order.totalAmount,
      paymentStatus: order.paymentStatus,
    });

    return ok(
      res,
      {
        _id: String(order._id),
        createdAt: order.createdAt,
        totalAmount: order.totalAmount,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        orderItems: order.orderItems,
        deliveryAddress: order.deliveryAddress,
      },
      201,
    );
  } catch (error) {
    return fail(
      res,
      "ORDER_CREATE_FAILED",
      error.message || "Unable to create order",
      500,
    );
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(50);
    const data = orders.map((order) => ({
      _id: String(order._id),
      createdAt: order.createdAt,
      totalAmount: order.totalAmount,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      orderItems: order.orderItems,
      deliveryAddress: order.deliveryAddress,
    }));

    return ok(res, data, 200);
  } catch (error) {
    return fail(
      res,
      "ORDER_LIST_FAILED",
      error.message || "Unable to fetch orders",
      500,
    );
  }
};
