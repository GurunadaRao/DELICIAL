import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function AuthRedirectRoute({ children }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/profile" replace />;
  }

  return children;
}
