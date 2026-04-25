import { create } from "zustand";

const readStorageUser = () => {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  refreshToken: null,
  isAuthenticated: false,

  hydrateFromStorage: () => {
    const token = localStorage.getItem("token");
    const refreshToken = localStorage.getItem("refreshToken");
    const user = readStorageUser();

    if (token && user) {
      set({
        user,
        token,
        refreshToken,
        isAuthenticated: true,
      });
      return true;
    }

    set({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
    });
    return false;
  },

  setAuthData: ({ token, user, refreshToken }) => {
    set({
      token,
      user,
      refreshToken: refreshToken || null,
      isAuthenticated: Boolean(token && user),
    });
  },

  clearAuthData: () => {
    set({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
    });
  },
}));
