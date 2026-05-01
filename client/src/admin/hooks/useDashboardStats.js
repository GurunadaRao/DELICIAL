import { useState, useEffect, useCallback } from "react";
import { adminApi } from "../services/adminApi";

/**
 * Custom hook for fetching dashboard statistics
 * @param {boolean} autoFetch - Whether to fetch data automatically on mount
 * @returns {Object} Dashboard stats, loading state, error, and refresh function
 */
export const useDashboardStats = (autoFetch = true) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(autoFetch);
  const [error, setError] = useState(null);

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await adminApi.getDashboardStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (err) {
      console.error("Failed to fetch dashboard stats:", err);
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (autoFetch) {
      fetchStats();
    }
  }, [autoFetch, fetchStats]);

  return { stats, loading, error, refresh: fetchStats };
};

export default useDashboardStats;