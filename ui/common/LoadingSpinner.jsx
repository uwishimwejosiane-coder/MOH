export default function LoadingSpinner() {
  return (
    <div className="flex items-center gap-2 text-sm text-slate-200">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
      Loading...
    </div>
  );
}
