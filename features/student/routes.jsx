import { Navigate, Route, Routes } from "react-router-dom";
import StudentLayout from "./layout/Layout.jsx";
import StudentDashboard from "./pages/Dashboard.jsx";
import StudentCourses from "./pages/Courses.jsx";
import StudentAssignments from "./pages/Assignments.jsx";
import StudentGrades from "./pages/Grades.jsx";

export default function StudentRoutes() {
  return (
    <Routes>
      <Route element={<StudentLayout />}>
        <Route index element={<StudentDashboard />} />
        <Route path="courses" element={<StudentCourses />} />
        <Route path="assignments" element={<StudentAssignments />} />
        <Route path="grades" element={<StudentGrades />} />
        <Route path="*" element={<Navigate to="." replace />} />
      </Route>
    </Routes>
  );
}
