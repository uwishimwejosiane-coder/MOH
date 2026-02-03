import { Navigate, Route, Routes } from "react-router-dom";
import TeacherLayout from "./layout/Layout.jsx";
import TeacherDashboard from "./pages/Dashboard.jsx";
import TeacherCourseManagement from "./pages/CourseManagement.jsx";
import TeacherGrading from "./pages/Grading.jsx";
import TeacherStudents from "./pages/Students.jsx";

export default function TeacherRoutes() {
  return (
    <Routes>
      <Route element={<TeacherLayout />}>
        <Route index element={<TeacherDashboard />} />
        <Route path="courses" element={<TeacherCourseManagement />} />
        <Route path="grading" element={<TeacherGrading />} />
        <Route path="students" element={<TeacherStudents />} />
        <Route path="*" element={<Navigate to="." replace />} />
      </Route>
    </Routes>
  );
}
