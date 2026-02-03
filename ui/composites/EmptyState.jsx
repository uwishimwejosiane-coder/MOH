export default function EmptyState({ title, description, action }) {
  return (
    <div className="space-y-2 text-center">
      <p className="text-sm font-semibold text-white">{title}</p>
      {description ? <p className="text-xs text-slate-300">{description}</p> : null}
      {action ? <div className="flex justify-center">{action}</div> : null}
    </div>
  );
}
