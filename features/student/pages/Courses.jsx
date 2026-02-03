import { useMemo, useState } from "react";
import { useStudentCourses } from "../hooks/useStudentCourses.js";
import CourseProgressPill from "../components/CourseProgressPill.jsx";
import { EmptyState, FilterBar } from "../../../ui/composites";
import { AsyncState, PageHeader, TableLayout } from "../../../ui/primitives";

export default function StudentCourses() {
  const { state } = useStudentCourses();
  const [query, setQuery] = useState("");

  const courses = state.data || [];
  const trimmedQuery = query.trim().toLowerCase();
  const filteredCourses = useMemo(() => {
    if (!trimmedQuery) {
      return courses;
    }
    return courses.filter((course) =>
      (course?.title || "").toLowerCase().includes(trimmedQuery)
    );
  }, [courses, trimmedQuery]);

  const rows = filteredCourses.map((course) => ({
    id: course.id,
    course: (
      <div className="space-y-1">
        <p className="text-sm font-semibold text-text-0">{course.title}</p>
        <p className="text-xs text-text-1">Course ID: {course.id}</p>
      </div>
    ),
    status: getCourseStatus(course?.progress),
    progress: <CourseProgressPill value={course?.progress} />
  }));

  return (
    <AsyncState status={state.status} error={state.error}>
      <div className="space-y-6">
        <PageHeader
          title="Courses"
          subtitle="Search and track your active learning paths."
        />

        <TableLayout
          title="My courses"
          actions={
            <FilterBar
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter by course name"
            />
          }
          columns={[
            { key: "course", header: "Course" },
            { key: "status", header: "Status" },
            { key: "progress", header: "Progress" }
          ]}
          rows={rows}
          emptyText={
            <EmptyState
              title="No matching courses"
              description="Try adjusting your search to find a course."
            />
          }
        />
      </div>
    </AsyncState>
  );
}

function getCourseStatus(progress) {
  if (progress === null || progress === undefined || progress === "") {
    return "Not started";
  }
  const numeric = typeof progress === "number" ? progress : Number(progress);
  if (!Number.isNaN(numeric)) {
    if (numeric >= 100) {
      return "Completed";
    }
    if (numeric > 0) {
      return "In progress";
    }
    return "Not started";
  }
  return String(progress);
}
