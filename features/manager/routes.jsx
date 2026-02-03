import { Navigate, Route, Routes } from "react-router-dom";
import ManagerLayout from "./layout/Layout.jsx";
import ManagerDashboard from "./pages/Dashboard.jsx";
import ManagerUsers from "./pages/Users.jsx";

export default function ManagerRoutes() {
  return (
    <Routes>
      <Route element={<ManagerLayout />}>
        <Route index element={<ManagerDashboard />} />
        <Route path="users" element={<ManagerUsers />} />
        <Route path="*" element={<Navigate to="." replace />} />
      </Route>
    </Routes>
  );
}
