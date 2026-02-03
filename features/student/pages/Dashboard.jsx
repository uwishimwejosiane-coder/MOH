import { useStudentDashboard } from "../hooks/useStudentDashboard.js";
import { ActivityItem, ProgressRow, StatTile } from "../../../ui/composites";
import { AsyncState, Card } from "../../../ui/primitives";

export default function StudentDashboard() {
  const { state } = useStudentDashboard();

  const data = state.data || {
    profile: {},
    courses: [],
    assignments: [],
    grades: []
  };

  const displayName = data.profile?.name || "Student";
  const averageGrade = getAverageGrade(data.grades);
  const weeklyProgress = getWeeklyProgress(data);
  const recentActivity = getRecentActivity(data);

  return (
    <AsyncState status={state.status} error={state.error}>
      <div className="space-y-6">
        
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-text-0">
                Good afternoon, {displayName}
              </h2>
              <p className="mt-1 text-sm text-text-1">
                Here's what's happening in your learning plan today.
              </p>
            </div>
            <span className="rounded-full border border-border-0 bg-surface-0 px-3 py-1 text-xs font-semibold text-text-1">
              Level 12
            </span>
          </div>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatTile label="Active Courses" value={data.courses.length} />
          <StatTile label="Assignments Due" value={data.assignments.length} />
          <StatTile label="Average Grade" value={averageGrade} />
          <StatTile label="Completed Lessons" value={weeklyProgress.completed} />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-text-0">
                  Weekly Progress
                </h3>
                <p className="text-sm text-text-1">
                  A quick look at this week's targets.
                </p>
              </div>
              <div className="space-y-3">
                {weeklyProgress.items.slice(0, 2).map((item) => (
                  <ProgressRow
                    key={item.label}
                    label={item.label}
                    valueText={item.subtitle}
                    percent={item.percent}
                  />
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-text-0">
                  Recent Activity
                </h3>
                <p className="text-sm text-text-1">
                  Latest updates from your courses.
                </p>
              </div>
              <div className="space-y-3">
                {recentActivity.slice(0, 2).map((item) => (
                  <ActivityItem
                    key={item.label}
                    title={item.label}
                    meta={`${item.subtitle} - ${item.time}`}
                  />
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AsyncState>
  );
}

function getAverageGrade(grades) {
  if (!Array.isArray(grades) || grades.length === 0) {
    return "N/A";
  }

  const numericGrades = grades
    .map((grade) => Number(grade?.value ?? grade))
    .filter((value) => Number.isFinite(value));

  if (numericGrades.length === 0) {
    return "N/A";
  }

  const average =
    numericGrades.reduce((total, value) => total + value, 0) /
    numericGrades.length;

  return `${Math.round(average)}%`;
}

function getWeeklyProgress(data) {
  const completed = data.courses.length
    ? Math.max(1, Math.round(data.courses.length / 2))
    : 0;

  return {
    completed,
    items: [
      {
        label: "Lessons completed",
        subtitle: `${completed} this week`,
        percent: Math.min(100, completed * 10)
      },
      {
        label: "Assignments due",
        subtitle: `${data.assignments.length} next 7 days`,
        percent: Math.min(100, data.assignments.length * 20)
      },
      {
        label: "Active courses",
        subtitle: `${data.courses.length} enrolled`,
        percent: Math.min(100, data.courses.length * 12)
      }
    ].filter((item) => item.percent !== undefined)
  };
}

function getRecentActivity(data) {
  const activity = [];
  if (data.assignments[0]?.title) {
    activity.push({
      label: data.assignments[0].title,
      subtitle: "New assignment available",
      time: "Today"
    });
  }
  if (data.courses[0]?.title) {
    activity.push({
      label: data.courses[0].title,
      subtitle: "New course update",
      time: "Yesterday"
    });
  }
  if (data.grades[0]?.value) {
    activity.push({
      label: `Grade posted: ${data.grades[0].value}`,
      subtitle: "Latest assessment",
      time: "This week"
    });
  }
  if (activity.length === 0) {
    activity.push({
      label: "No recent updates",
      subtitle: "Check back later for activity.",
      time: "--"
    });
  }
  return activity.slice(0, 4);
}
