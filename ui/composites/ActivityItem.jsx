export default function ActivityItem({ title, meta, statusDotColor }) {
  const dotClass = statusDotColor || "bg-surface-0";

  return (
    <div className="flex items-start gap-3">
      <span
        className={`mt-2 h-2 w-2 rounded-full border border-border-0 ${dotClass}`}
      />
      <div className="flex-1">
        <p className="text-sm font-semibold text-text-0">{title}</p>
        {meta ? <p className="text-xs text-text-1">{meta}</p> : null}
      </div>
    </div>
  );
}
