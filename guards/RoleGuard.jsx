import { Navigate } from "react-router-dom";
import { useAuth } from "../app/providers/AuthProvider.jsx";
import { ROUTES } from "../constants/routes.js";

export default function RoleGuard({ allowedRoles, children }) {
  const { role } = useAuth();

  if (!allowedRoles.includes(role)) {
    return <Navigate to={ROUTES.unauthorized} replace />;
  }

  return children;
}
