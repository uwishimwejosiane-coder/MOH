import { Card as GlassCard } from "../../../ui/primitives";

export default function AdminReports() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Reports</h2>
      <GlassCard title="Insights">
        Track completion rates and platform adoption.
      </GlassCard>
    </div>
  );
}

