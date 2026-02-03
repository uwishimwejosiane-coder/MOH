import GlassPanel from "../../../ui/effects/GlassPanel.jsx";

export default function StatCard({ label, value }) {
  return (
    <GlassPanel className="flex flex-col gap-2">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
        {label}
      </p>
      <p className="text-3xl font-semibold text-white">{value}</p>
    </GlassPanel>
  );
}
