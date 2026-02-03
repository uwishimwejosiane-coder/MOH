export default function GlassPanel({ children, className = "" }) {
  return (
    <div
      className={`rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-2xl shadow-glass ${className}`}
    >
      {children}
    </div>
  );
}
