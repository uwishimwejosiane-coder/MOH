import ProgressBar from "../common/ProgressBar.jsx";

export default function ProgressRow({ label, valueText, percent, icon }) {
  const safePercent = Number.isFinite(percent) ? percent : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm text-text-1">
        <div className="flex items-center gap-2">
          {icon ? <span className="text-text-1">{icon}</span> : null}
          <span className="text-text-0">{label}</span>
        </div>
        <span className="text-text-1">{valueText}</span>
      </div>
      <ProgressBar value={safePercent} />
    </div>
  );
}
