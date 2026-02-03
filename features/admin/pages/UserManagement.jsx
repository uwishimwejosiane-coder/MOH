import { Card as GlassCard } from "../../../ui/primitives";

export default function AdminUserManagement() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">User Management</h2>
      <GlassCard title="Roles & access">
        Review user permissions and onboarding requests.
      </GlassCard>
    </div>
  );
}

