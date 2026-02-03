import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../app/providers/AuthProvider.jsx";
import { ROUTES } from "../constants/routes.js";

export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.login} replace />;
  }

  return <Outlet />;
}
