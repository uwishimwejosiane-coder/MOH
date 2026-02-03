export default function Select(props) {
  return (
    <select
      {...props}
      className="w-full rounded-xl border border-border-0 bg-surface-0 px-3 py-2 text-sm text-text-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40"
    />
  );
}
