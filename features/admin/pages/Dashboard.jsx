// DEPRECATED: admin dashboards route to manager.
import StatCard from "../../../ui/cards/StatCard.jsx";
import { Card as GlassCard } from "../../../ui/primitives";
import LoadingSpinner from "../../../ui/common/LoadingSpinner.jsx";
import { useAdminDashboard } from "../hooks/useAdminDashboard.js";

export default function AdminDashboard() {
  const { state } = useAdminDashboard();

  if (state.status === "loading" || state.status === "idle") {
    return (
      <div className="space-y-6">
        <LoadingSpinner />
      </div>
    );
  }

  if (state.status === "failure") {
    return (
      <div className="space-y-6">
        <p className="text-sm text-amber-200">Moodle connection failed.</p>
      </div>
    );
  }

  const data = state.data || { profile: {} };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Active Users" value={128} />
        <StatCard label="Pending Requests" value={6} />
        <StatCard label="Reports" value={4} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <GlassCard title="Welcome">
          Hello {data.profile?.name || "Admin"}, monitor system performance.
        </GlassCard>
        <GlassCard title="Recent activity">
          New course uploads and role requests are ready for review.
        </GlassCard>
      </div>
    </div>
  );
}

