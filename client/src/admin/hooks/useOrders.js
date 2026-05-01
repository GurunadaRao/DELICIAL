import { useState, useEffect, useCallback } from "react";
import { adminApi } from "../services/adminApi";

/**
 * Custom hook for fetching and managing orders
 * @param {Object} initialParams - Initial filter parameters
 * @returns {Object} Orders, loading state, error, and management functions
 */
export const useOrders = (initialParams = {}) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    pages: 0,
    hasMore: false,
  });
  const [filters, setFilters] = useState(initialParams);

  const fetchOrders = useCallback(async (params = {}) => {
    try {
      setLoading(true);
      setError(null);
      const queryParams = { ...pagination, ...filters, ...params };
      const response = await adminApi.getOrders(queryParams);
      
      if (response.success) {
        setOrders(response.data.orders);
        setPagination(response.data.pagination);
      }
    } catch (err) {
      console.error("Failed to fetch orders:", err);
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  }, [pagination, filters]);

  const updateOrderStatus = useCallback(async (orderId, status) => {
    try {
      const response = await adminApi.updateOrderStatus(orderId, status);
      if (response.success) {
        // Update local state
        setOrders(prevOrders =>
          prevOrders.map(order =>
            order._id === orderId
              ? { ...order, status: response.data.status }
              : order
          )
        );
        return true;
      }
      return false;
    } catch (err) {
      console.error("Failed to update order status:", err);
      return false;
    }
  }, []);

  const applyFilters = useCallback((newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    setPagination(prev => ({ ...prev, page: 1 })); // Reset to page 1 when filtering
  }, []);

  const changePage = useCallback((page) => {
    setPagination(prev => ({ ...prev, page }));
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return {
    orders,
    loading,
    error,
    pagination,
    filters,
    refresh: fetchOrders,
    updateOrderStatus,
    applyFilters,
    changePage,
  };
};

export default useOrders;