import { useEffect, useMemo, useState } from "react";
import { idle, loading, success, failure } from "../../../core/data/requestState.js";
import { normalizeAppError } from "../../../core/errors/appError.js";
import { listCourses } from "../services";
import { EmptyState, FilterBar } from "../../../ui/composites";
import { AsyncState, PageHeader, TableLayout } from "../../../ui/primitives";

export default function TeacherCourses() {
  const [state, setState] = useState(idle());
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function run() {
      setState(loading());
      try {
        const data = await listCourses();
        if (!cancelled) {
          setState(success(data));
        }
      } catch (err) {
        if (!cancelled) {
          setState(failure(normalizeAppError(err)));
        }
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, []);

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
        <p className="text-sm font-semibold text-white">
          {course?.title || "Untitled course"}
        </p>
        <p className="text-xs text-slate-300">Course ID: {course?.id}</p>
      </div>
    ),
    status: getCourseStatus(course?.status),
    learners: getLearners(course)
  }));

  return (
    <AsyncState status={state.status} error={state.error}>
      <div className="space-y-6">
        <PageHeader
          title="Courses"
          subtitle="Review courses, status, and progress at a glance."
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
            { key: "learners", header: "Learners" }
          ]}
          rows={rows}
          emptyText={
            <EmptyState
              title="No courses found"
              description="Try adjusting your search to find a course."
            />
          }
        />
      </div>
    </AsyncState>
  );
}

function getCourseStatus(status) {
  if (!status) {
    return "Active";
  }
  return status;
}

function getLearners(course) {
  const count = Number(
    course?.learners ?? course?.students ?? course?.studentCount ?? 0
  );
  if (Number.isFinite(count) && count > 0) {
    return count;
  }
  return "-";
}
