export default function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-3xl border border-border-0 bg-surface-0 p-6 shadow-glass ${className}`.trim()}
    >
      {children}
    </div>
  );
}
