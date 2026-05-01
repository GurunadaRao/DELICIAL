import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

// Create axios instance for admin API
const adminAxios = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
adminAxios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
adminAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem("authToken");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

/**
 * Admin API Service
 * Handles all admin-related API calls
 */
export const adminApi = {
  // Dashboard Statistics
  getDashboardStats: async () => {
    const response = await adminAxios.get("/admin/stats");
    return response.data;
  },

  // Orders Summary
  getOrdersSummary: async (limit = 10) => {
    const response = await adminAxios.get("/admin/orders/summary", {
      params: { limit },
    });
    return response.data;
  },

  // Get all orders with pagination and filters
  getOrders: async (params = {}) => {
    const response = await adminAxios.get("/admin/orders", { params });
    return response.data;
  },

  // Get single order details
  getOrderById: async (id) => {
    const response = await adminAxios.get(`/admin/orders/${id}`);
    return response.data;
  },

  // Update order status
  updateOrderStatus: async (id, status) => {
    const response = await adminAxios.patch(`/admin/orders/${id}/status`, {
      status,
    });
    return response.data;
  },

  // Get all reservations
  getReservations: async (params = {}) => {
    const response = await adminAxios.get("/admin/reservations", { params });
    return response.data;
  },

  // Update reservation status
  updateReservationStatus: async (id, status) => {
    const response = await adminAxios.patch(
      `/admin/reservations/${id}/status`,
      { status }
    );
    return response.data;
  },
};

export default adminApi;