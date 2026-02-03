import { useTeacherDashboard } from "../hooks/useTeacherDashboard.js";
import { StatTile } from "../../../ui/composites";
import { AsyncState, Card, Card as GlassCard, PageHeader } from "../../../ui/primitives";

export default function TeacherDashboard() {
  const { state } = useTeacherDashboard();

  const data = state.data || { courses: [], assignments: [] };
  const studentsCount = Array.isArray(data.courses)
    ? data.courses.reduce((total, course) => {
        const count = Number(
          course?.learners ?? course?.students ?? course?.studentCount ?? 0
        );
        return total + (Number.isFinite(count) ? count : 0);
      }, 0)
    : 0;

  const coursesPreview = data.courses.slice(0, 4);

  return (
    <AsyncState
      status={state.status}
      error={
        state.status === "failure"
          ? { message: "Moodle connection failed" }
          : state.error
      }
    >
      <div className="space-y-6">
        <PageHeader
          title="Teacher overview"
          subtitle="Stay on top of active courses and upcoming reviews."
        />

        <div className="grid gap-4 md:grid-cols-3">
          <StatTile label="Active Courses" value={data.courses.length} />
          <StatTile label="Assignments" value={data.assignments.length} />
          <StatTile label="Students" value={studentsCount} />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <GlassCard title="Teaching focus">
            Prioritize course feedback and schedule live sessions.
          </GlassCard>
          <GlassCard title="Next review">
            {data.assignments[0]?.title || "No assignments"}
          </GlassCard>
        </div>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">My courses</h2>
            <span className="text-sm text-slate-300">
              Showing {coursesPreview.length} of {data.courses.length}
            </span>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {coursesPreview.map((course) => (
              <Card key={course.id}>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-white">
                    {course?.title || "Untitled course"}
                  </p>
                  <p className="text-xs text-slate-300">
                    Course ID: {course?.id}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </AsyncState>
  );
}

