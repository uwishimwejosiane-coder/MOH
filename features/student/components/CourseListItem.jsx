import { Card } from "../../../ui/primitives";

function formatProgress(value) {
  if (value === null || value === undefined || value === "") {
    return "Not started";
  }
  if (typeof value === "number" && Number.isFinite(value)) {
    return `${Math.round(value)}%`;
  }
  const numeric = Number(value);
  if (!Number.isNaN(numeric)) {
    return `${Math.round(numeric)}%`;
  }
  return String(value);
}

export default function CourseListItem({ course }) {
  const title = course?.title || "Untitled course";
  const progressLabel = formatProgress(course?.progress);

  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-text-0">{title}</p>
          <p className="text-xs text-text-1">Course ID: {course?.id}</p>
        </div>
        <span className="rounded-full border border-border-0 bg-surface-0 px-2.5 py-1 text-xs font-semibold text-text-1">
          {progressLabel}
        </span>
      </div>
    </Card>
  );
}
