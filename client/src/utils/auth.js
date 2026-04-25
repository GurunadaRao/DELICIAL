// Authentication utility functions
import { useAuthStore } from "../store/authStore";

// Check if user is authenticated
export const isAuthenticated = () => {
  const state = useAuthStore.getState();
  const token = state.token || localStorage.getItem("token");
  const userObj = state.user;
  const user = userObj ? JSON.stringify(userObj) : localStorage.getItem("user");

  if (!token || !user) {
    return false;
  }

  try {
    // Basic token validation (you can add more sophisticated validation)
    const userData = JSON.parse(user);
    return !!(userData.email && token);
  } catch (error) {
    console.error("Error parsing user data:", error);
    return false;
  }
};

// Get current user data
export const getCurrentUser = () => {
  const stateUser = useAuthStore.getState().user;
  if (stateUser) {
    return stateUser;
  }

  try {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
};

// Get auth token
export const getAuthToken = () => {
  return useAuthStore.getState().token || localStorage.getItem("token");
};

// Clear authentication data
export const clearAuth = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("refreshToken");
  useAuthStore.getState().clearAuthData();
};

// Set authentication data
export const setAuth = (token, userData, refreshToken = null) => {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(userData));
  if (refreshToken) {
    localStorage.setItem("refreshToken", refreshToken);
  }
  useAuthStore.getState().setAuthData({
    token,
    user: userData,
    refreshToken,
  });
};

// Check if token is expired (basic check)
export const isTokenExpired = (token) => {
  if (!token) return true;

  try {
    // Decode JWT token (without verification)
    const payload = JSON.parse(atob(token.split(".")[1]));
    const currentTime = Date.now() / 1000;

    return payload.exp < currentTime;
  } catch (error) {
    console.error("Error checking token expiration:", error);
    return true;
  }
};

// Validate session on app start
export const validateSession = () => {
  const token = getAuthToken();
  const user = getCurrentUser();

  if (!token || !user) {
    clearAuth();
    useAuthStore.getState().hydrateFromStorage();
    return false;
  }

  if (isTokenExpired(token)) {
    console.log("Token expired, clearing session");
    clearAuth();
    useAuthStore.getState().hydrateFromStorage();
    return false;
  }

  useAuthStore.getState().setAuthData({
    token,
    user,
    refreshToken: localStorage.getItem("refreshToken"),
  });

  return true;
};
