import { Navigate } from "react-router-dom";
import { useAuth } from "../providers/AuthProvider.jsx";

export default function RoleRedirect() {
  const { user, role } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role === "student") {
    return <Navigate to="/dashboard/student" replace />;
  }
  if (role === "teacher") {
    return <Navigate to="/dashboard/teacher" replace />;
  }
  if (role === "courseCreator") {
    return <Navigate to="/dashboard/course-creator" replace />;
  }
  if (role === "manager") {
    return <Navigate to="/dashboard/manager" replace />;
  }
  if (role === "siteAdmin") {
    return <Navigate to="/dashboard/site-admin" replace />;
  }
  if (role === "admin") {
    return <Navigate to="/dashboard/manager" replace />;
  }

  return <Navigate to="/login" replace />;
}
