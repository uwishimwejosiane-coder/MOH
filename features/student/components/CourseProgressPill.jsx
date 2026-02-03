export default function CourseProgressPill({ value }) {
  let displayValue = "Not started";

  if (value !== null && value !== undefined && value !== "") {
    if (typeof value === "number" && Number.isFinite(value)) {
      displayValue = `${Math.round(value)}%`;
    } else if (typeof value === "string") {
      const trimmed = value.trim();
      if (trimmed === "") {
        displayValue = "Not started";
      } else if (!Number.isNaN(Number(trimmed))) {
        displayValue = `${Math.round(Number(trimmed))}%`;
      } else {
        displayValue = trimmed;
      }
    } else {
      displayValue = String(value);
    }
  }

  return (
    <span className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white/80">
      {displayValue}
    </span>
  );
}
