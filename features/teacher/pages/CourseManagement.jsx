import CourseCard from "../components/CourseCard.jsx";
import { useTeacherDashboard } from "../hooks/useTeacherDashboard.js";

export default function TeacherCourseManagement() {
  const { data } = useTeacherDashboard();

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Course Management</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {data.courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
