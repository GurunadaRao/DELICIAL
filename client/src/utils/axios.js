import axios from "axios";
import { clearAuth } from "./auth";
import { useAuthStore } from "../store/authStore";

let isRefreshingToken = false;
let pendingRequests = [];

const subscribeTokenRefresh = (callback) => {
  pendingRequests.push(callback);
};

const resolvePendingRequests = (nextToken) => {
  pendingRequests.forEach((callback) => callback(nextToken));
  pendingRequests = [];
};

const normalizeApiBaseUrl = (rawBaseUrl) => {
  const sanitized = String(rawBaseUrl || "")
    .trim()
    .replace(/\/+$/, "");

  if (!sanitized) {
    return sanitized;
  }

  if (sanitized.endsWith("/api/v1")) {
    return sanitized;
  }

  // Accept server root, /api, and /api/v1 inputs, but always target the versioned API.
  if (sanitized.endsWith("/api")) {
    return `${sanitized}/v1`;
  }

  if (/^https?:\/\//i.test(sanitized)) {
    return `${sanitized}/api/v1`;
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

  return ["/auth/login", "/auth/signup", "/auth/google", "/auth/refresh"].some(
    (path) => url.includes(path),
  );
};

const refreshAccessToken = async () => {
  const refreshToken =
    useAuthStore.getState().refreshToken ||
    localStorage.getItem("refreshToken");

  if (!refreshToken) {
    throw new Error("Missing refresh token");
  }

  const response = await axios.post(
    `${instance.defaults.baseURL}/auth/refresh`,
    { refreshToken },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  const payload = response.data?.data;
  if (!payload?.accessToken || !payload?.user) {
    throw new Error("Invalid refresh response");
  }

  localStorage.setItem("token", payload.accessToken);
  localStorage.setItem("user", JSON.stringify(payload.user));

  if (payload.refreshToken) {
    localStorage.setItem("refreshToken", payload.refreshToken);
  }

  useAuthStore.getState().setAuthData({
    token: payload.accessToken,
    user: payload.user,
    refreshToken: payload.refreshToken || localStorage.getItem("refreshToken"),
  });

  return payload.accessToken;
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
  async (error) => {
    console.error("Response error:", {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });

    // Handle 401 Unauthorized errors with one-time token refresh and retry.
    if (error.response?.status === 401) {
      const requestUrl = error.config?.url || "";

      if (shouldBypassGlobalAuthRedirect(requestUrl)) {
        return Promise.reject(error);
      }

      const originalRequest = error.config;

      if (originalRequest?._retry) {
        clearAuth();

        if (
          window.location.pathname !== "/login" &&
          window.location.pathname !== "/signup"
        ) {
          window.location.href = "/login";
        }

        return Promise.reject(error);
      }

      if (isRefreshingToken) {
        return new Promise((resolve, reject) => {
          subscribeTokenRefresh((nextToken) => {
            if (!nextToken) {
              reject(error);
              return;
            }

            originalRequest.headers.Authorization = `Bearer ${nextToken}`;
            resolve(instance(originalRequest));
          });
        });
      }

      originalRequest._retry = true;
      isRefreshingToken = true;

      try {
        const nextToken = await refreshAccessToken();
        resolvePendingRequests(nextToken);
        originalRequest.headers.Authorization = `Bearer ${nextToken}`;
        return instance(originalRequest);
      } catch (refreshError) {
        resolvePendingRequests(null);
        clearAuth();

        if (
          window.location.pathname !== "/login" &&
          window.location.pathname !== "/signup"
        ) {
          window.location.href = "/login";
        }

        return Promise.reject(refreshError);
      } finally {
        isRefreshingToken = false;
      }
    }

    return Promise.reject(error);
  },
);

export default instance;
