export default function Button({ children, variant = "primary", ...props }) {
  const styles =
    variant === "ghost"
      ? "border border-white/20 bg-white/5 text-white hover:bg-white/10"
      : "bg-white text-slate-900 hover:bg-slate-200";

  return (
    <button
      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${styles}`}
      {...props}
    >
      {children}
    </button>
  );
}
