import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ROUTES } from "../constants/routes.js";
import { ROLES } from "../constants/roles.js";
import ProtectedRoute from "../guards/ProtectedRoute.jsx";
import RoleGuard from "../guards/RoleGuard.jsx";
import Login from "../pages/Login.jsx";
import Unauthorized from "../pages/Unauthorized.jsx";
import NotFound from "../errors/NotFound.jsx";
import RoleRedirect from "../app/router/RoleRedirect.jsx";

const StudentRoutes = lazy(() => import("../features/student/routes.jsx"));
const TeacherRoutes = lazy(() => import("../features/teacher/routes.jsx"));
const CourseCreatorRoutes = lazy(
  () => import("../features/courseCreator/routes.jsx")
);
const ManagerRoutes = lazy(() => import("../features/manager/routes.jsx"));
const SiteAdminRoutes = lazy(() => import("../features/siteAdmin/routes.jsx"));

export default function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.root} element={<Navigate to={ROUTES.login} replace />} />
      <Route path={ROUTES.login} element={<Login />} />
      <Route path={ROUTES.unauthorized} element={<Unauthorized />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<RoleRedirect />} />
        <Route path="/dashboard/admin/*" element={<Navigate to="/dashboard/manager" replace />} />
        <Route
          path="/dashboard/student/*"
          element={
            <RoleGuard allowedRoles={[ROLES.student]}>
              <Suspense fallback={null}>
                <StudentRoutes />
              </Suspense>
            </RoleGuard>
          }
        />
        <Route
          path="/dashboard/teacher/*"
          element={
            <RoleGuard allowedRoles={[ROLES.teacher]}>
              <Suspense fallback={null}>
                <TeacherRoutes />
              </Suspense>
            </RoleGuard>
          }
        />
        <Route
          path="/dashboard/course-creator/*"
          element={
            <RoleGuard allowedRoles={[ROLES.courseCreator]}>
              <Suspense fallback={null}>
                <CourseCreatorRoutes />
              </Suspense>
            </RoleGuard>
          }
        />
        <Route
          path="/dashboard/manager/*"
          element={
            <RoleGuard allowedRoles={[ROLES.manager, ROLES.admin]}>
              <Suspense fallback={null}>
                <ManagerRoutes />
              </Suspense>
            </RoleGuard>
          }
        />
        <Route
          path="/dashboard/site-admin/*"
          element={
            <RoleGuard allowedRoles={[ROLES.siteAdmin]}>
              <Suspense fallback={null}>
                <SiteAdminRoutes />
              </Suspense>
            </RoleGuard>
          }
        />
      </Route>

      <Route path={ROUTES.notFound} element={<NotFound />} />
    </Routes>
  );
}
