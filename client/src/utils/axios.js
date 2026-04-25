import axios from "axios";
import { clearAuth } from "./auth";
import { useAuthStore } from "../store/authStore";

const normalizeApiBaseUrl = (rawBaseUrl) => {
  const sanitized = String(rawBaseUrl || "")
    .trim()
    .replace(/\/+$/, "");

  if (!sanitized) {
    return sanitized;
  }

  // Accept both /api and /api/v1 inputs, but always target the versioned API.
  if (sanitized.endsWith("/api")) {
    return `${sanitized}/v1`;
  }

  return sanitized;
};

const resolveApiBaseUrl = () => {
  if (import.meta.env.VITE_API_BASE_URL) {
    return normalizeApiBaseUrl(import.meta.env.VITE_API_BASE_URL);
  }

  // In docker-compose, client commonly runs on :3000 and server on :5000.
  if (typeof window !== "undefined" && window.location.port === "3000") {
    return "http://localhost:5000/api/v1";
  }

  return "http://localhost:3000/api/v1";
};

const instance = axios.create({
  // baseURL can be configured via VITE_API_BASE_URL in client/.env
  baseURL: resolveApiBaseUrl(),
  headers: {
    "Content-Type": "application/json",
  },
});

const shouldBypassGlobalAuthRedirect = (requestUrl = "") => {
  const url = String(requestUrl || "");

  return ["/auth/login", "/auth/signup", "/auth/google"].some((path) =>
    url.includes(path),
  );
};

// Request interceptor for debugging and adding auth token
instance.interceptors.request.use(
  (config) => {
    // Add auth token to all requests
    const token =
      useAuthStore.getState().token || localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log("Request:", {
      method: config.method,
      url: config.url,
      data: config.data,
      headers: config.headers,
    });
    return config;
  },
  (error) => {
    console.error("Request error:", error);
    return Promise.reject(error);
  },
);

// Response interceptor for debugging and handling auth errors
instance.interceptors.response.use(
  (response) => {
    console.log("Response:", {
      status: response.status,
      data: response.data,
      headers: response.headers,
    });
    return response;
  },
  (error) => {
    console.error("Response error:", {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });

    // Handle 401 Unauthorized errors
    if (error.response?.status === 401) {
      const requestUrl = error.config?.url || "";

      if (shouldBypassGlobalAuthRedirect(requestUrl)) {
        return Promise.reject(error);
      }

      console.log("Session expired, clearing local storage");
      clearAuth();

      // Redirect to login if not already there
      if (
        window.location.pathname !== "/login" &&
        window.location.pathname !== "/signup"
      ) {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  },
);

export default instance;
