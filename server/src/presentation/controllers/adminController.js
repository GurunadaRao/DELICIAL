import Order from "../../../models/orderModel.js";
import Reservation from "../../../models/reservationModel.js";
import Product from "../../../models/productModel.js";
import { AuthUser } from "../../modules/auth/infrastructure/authUserModel.js";
import { fail, ok } from "../../shared/utils/response.js";

/**
 * Get dashboard statistics for admin
 * Returns key metrics for the restaurant operations
 */
export const getDashboardStats = async (req, res) => {
  try {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekStart = new Date(todayStart);
    weekStart.setDate(weekStart.getDate() - 7);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    // Parallel fetch all statistics
    const [
      todayOrders,
      weekOrders,
      monthOrders,
      todayRevenue,
      weekRevenue,
      monthRevenue,
      pendingOrdersCount,
      totalProducts,
      activeReservations,
      totalCustomers
    ] = await Promise.all([
      // Today's orders
      Order.countDocuments({
        createdAt: { $gte: todayStart }
      }),
      // This week's orders
      Order.countDocuments({
        createdAt: { $gte: weekStart }
      }),
      // This month's orders
      Order.countDocuments({
        createdAt: { $gte: monthStart }
      }),
      // Today's revenue
      Order.aggregate([
        { $match: { createdAt: { $gte: todayStart } } },
        { $group: { _id: null, total: { $sum: "$totalAmount" } } }
      ]),
      // This week's revenue
      Order.aggregate([
        { $match: { createdAt: { $gte: weekStart } } },
        { $group: { _id: null, total: { $sum: "$totalAmount" } } }
      ]),
      // This month's revenue
      Order.aggregate([
        { $match: { createdAt: { $gte: monthStart } } },
        { $group: { _id: null, total: { $sum: "$totalAmount" } } }
      ]),
      // Pending orders (payment pending)
      Order.countDocuments({ paymentStatus: "Pending" }),
      // Total products
      Product.countDocuments({ isAvailable: true }),
      // Today's confirmed reservations
      Reservation.countDocuments({
        date: todayStart.toISOString().split('T')[0],
        status: "Confirmed"
      }),
      // Total customers
      AuthUser.countDocuments({ role: "customer" })
    ]);

    const stats = {
      orders: {
        today: todayOrders,
        week: weekOrders,
        month: monthOrders
      },
      revenue: {
        today: todayRevenue[0]?.total || 0,
        week: weekRevenue[0]?.total || 0,
        month: monthRevenue[0]?.total || 0
      },
      pendingOrders: pendingOrdersCount,
      preparingOrders: 0, // Will be implemented when status field is added
      activeProducts: totalProducts,
      activeReservations: activeReservations,
      totalCustomers: totalCustomers
    };

    return ok(res, stats, 200);
  } catch (error) {
    console.error("Dashboard stats error:", error);
    return fail(
      res,
      "DASHBOARD_STATS_FAILED",
      error.message || "Unable to fetch dashboard statistics",
      500
    );
  }
};

/**
 * Get orders summary for dashboard
 * Returns recent orders with key information
 */
export const getOrdersSummary = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    
    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate("userId", "name email phone")
      .lean();

    const summary = orders.map(order => ({
      _id: String(order._id),
      orderId: String(order._id).slice(-6).toUpperCase(),
      customer: order.userId ? {
        name: order.userId.name,
        phone: order.userId.phone,
        email: order.userId.email
      } : null,
      totalAmount: order.totalAmount,
      status: order.paymentStatus, // Using paymentStatus as status for now
      paymentStatus: order.paymentStatus,
      paymentMethod: order.paymentMethod,
      itemCount: order.orderItems?.length || 0,
      createdAt: order.createdAt,
      deliveryAddress: order.deliveryAddress
    }));

    return ok(res, {
      orders: summary,
      count: summary.length
    }, 200);
  } catch (error) {
    console.error("Orders summary error:", error);
    return fail(
      res,
      "ORDERS_SUMMARY_FAILED",
      error.message || "Unable to fetch orders summary",
      500
    );
  }
};

/**
 * Get all orders with pagination and filters (Admin)
 */
export const getAllOrders = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      paymentStatus,
      startDate,
      endDate,
      search,
      orderBy = "createdAt",
      order = "desc"
    } = req.query;

    // Build filter query
    const filter = {};

    if (paymentStatus) {
      filter.paymentStatus = paymentStatus;
    }

    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    if (search) {
      // Search in customer name, email, or order ID
      const users = await AuthUser.find({
        $or: [
          { name: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
          { phone: { $regex: search, $options: "i" } }
        ]
      }).select("_id");
      
      const userIds = users.map(u => u._id);
      filter.$or = [
        { userId: { $in: userIds } },
        { _id: search.length === 24 ? search : undefined }.filter(Boolean)
      ].filter(Boolean);
    }

    // Build sort
    const sort = {};
    sort[orderBy] = order === "desc" ? -1 : 1;

    // Execute query with pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [orders, total] = await Promise.all([
      Order.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit))
        .populate("userId", "name email phone")
        .lean(),
      Order.countDocuments(filter)
    ]);

    const orderList = orders.map(order => ({
      _id: String(order._id),
      orderId: String(order._id).slice(-6).toUpperCase(),
      customer: order.userId ? {
        name: order.userId.name,
        phone: order.userId.phone,
        email: order.userId.email
      } : null,
      totalAmount: order.totalAmount,
      status: order.paymentStatus, // Using paymentStatus as status for now
      paymentStatus: order.paymentStatus,
      paymentMethod: order.paymentMethod,
      orderItems: order.orderItems,
      itemCount: order.orderItems?.length || 0,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
      deliveryAddress: order.deliveryAddress
    }));

    return ok(res, {
      orders: orderList,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit)),
        hasMore: skip + orderList.length < total
      }
    }, 200);
  } catch (error) {
    console.error("Get all orders error:", error);
    return fail(
      res,
      "GET_ORDERS_FAILED",
      error.message || "Unable to fetch orders",
      500
    );
  }
};

/**
 * Get single order details (Admin)
 */
export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const order = await Order.findById(id)
      .populate("userId", "name email phone city address photoURL")
      .lean();

    if (!order) {
      return fail(res, "ORDER_NOT_FOUND", "Order not found", 404);
    }

    const orderData = {
      _id: String(order._id),
      orderId: String(order._id).slice(-6).toUpperCase(),
      customer: order.userId ? {
        id: String(order.userId._id),
        name: order.userId.name,
        phone: order.userId.phone,
        email: order.userId.email,
        city: order.userId.city,
        address: order.userId.address,
        photoURL: order.userId.photoURL
      } : null,
      totalAmount: order.totalAmount,
      status: order.paymentStatus, // Using paymentStatus as status for now
      paymentStatus: order.paymentStatus,
      paymentMethod: order.paymentMethod,
      orderItems: order.orderItems,
      deliveryAddress: order.deliveryAddress,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt
    };

    return ok(res, orderData, 200);
  } catch (error) {
    console.error("Get order error:", error);
    if (error.kind === "ObjectId") {
      return fail(res, "ORDER_NOT_FOUND", "Invalid order ID", 404);
    }
    return fail(
      res,
      "GET_ORDER_FAILED",
      error.message || "Unable to fetch order",
      500
    );
  }
};

/**
 * Update order payment status (Admin)
 * Note: This updates paymentStatus since the current schema doesn't have order status
 */
export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ["Pending", "Paid", "Failed"];
    
    if (!status || !validStatuses.includes(status)) {
      return fail(
        res,
        "INVALID_STATUS",
        `Status must be one of: ${validStatuses.join(", ")}`,
        400
      );
    }

    const order = await Order.findById(id);
    
    if (!order) {
      return fail(res, "ORDER_NOT_FOUND", "Order not found", 404);
    }

    // Prevent status change on already paid orders
    if (order.paymentStatus === "Paid") {
      return fail(
        res,
        "ORDER_ALREADY_PAID",
        "Cannot change status of paid orders",
        400
      );
    }

    order.paymentStatus = status;
    await order.save();

    return ok(res, {
      _id: String(order._id),
      status: order.paymentStatus,
      paymentStatus: order.paymentStatus,
      updatedAt: order.updatedAt
    }, 200);
  } catch (error) {
    console.error("Update order status error:", error);
    if (error.kind === "ObjectId") {
      return fail(res, "ORDER_NOT_FOUND", "Invalid order ID", 404);
    }
    return fail(
      res,
      "UPDATE_ORDER_FAILED",
      error.message || "Unable to update order",
      500
    );
  }
};

/**
 * Get reservations list (Admin)
 */
export const getAllReservations = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      status,
      startDate,
      endDate,
      orderBy = "dateTime",
      order = "desc"
    } = req.query;

    const filter = {};

    if (status) {
      filter.status = status;
    }

    // Note: Reservation uses separate date (string) and time (string) fields
    // For date range filtering, we filter by the date field
    if (startDate) {
      const startDateStr = new Date(startDate).toISOString().split('T')[0];
      filter.date = { $gte: startDateStr };
    }
    if (endDate) {
      const endDateStr = new Date(endDate).toISOString().split('T')[0];
      filter.date = { ...filter.date, $lte: endDateStr };
    }

    // Map orderBy to valid reservation fields
    const validSortFields = ['createdAt', 'date', 'time', 'guests', 'status'];
    const sortField = validSortFields.includes(orderBy) ? orderBy : 'createdAt';
    const sort = {};
    sort[sortField] = order === "desc" ? -1 : 1;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [reservations, total] = await Promise.all([
      Reservation.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit))
        .populate("userId", "name email phone")
        .lean(),
      Reservation.countDocuments(filter)
    ]);

    const reservationList = reservations.map(res => ({
      _id: String(res._id),
      customer: res.userId ? {
        name: res.userId.name,
        phone: res.userId.phone,
        email: res.userId.email
      } : {
        name: res.name,
        phone: res.phone,
        email: res.email
      },
      guests: res.guests,
      date: res.date,
      time: res.time,
      occasion: res.occasion,
      notes: res.notes,
      status: res.status,
      createdAt: res.createdAt
    }));

    return ok(res, {
      reservations: reservationList,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit)),
        hasMore: skip + reservationList.length < total
      }
    }, 200);
  } catch (error) {
    console.error("Get reservations error:", error);
    return fail(
      res,
      "GET_RESERVATIONS_FAILED",
      error.message || "Unable to fetch reservations",
      500
    );
  }
};

/**
 * Update reservation status (Admin)
 */
export const updateReservationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ["Confirmed", "Cancelled"];
    
    if (!status || !validStatuses.includes(status)) {
      return fail(
        res,
        "INVALID_STATUS",
        `Status must be one of: ${validStatuses.join(", ")}`,
        400
      );
    }

    const reservation = await Reservation.findById(id);
    
    if (!reservation) {
      return fail(res, "RESERVATION_NOT_FOUND", "Reservation not found", 404);
    }

    reservation.status = status;
    await reservation.save();

    return ok(res, {
      _id: String(reservation._id),
      status: reservation.status,
      updatedAt: reservation.updatedAt
    }, 200);
  } catch (error) {
    console.error("Update reservation status error:", error);
    if (error.kind === "ObjectId") {
      return fail(res, "RESERVATION_NOT_FOUND", "Invalid reservation ID", 404);
    }
    return fail(
      res,
      "UPDATE_RESERVATION_FAILED",
      error.message || "Unable to update reservation",
      500
    );
  }
};