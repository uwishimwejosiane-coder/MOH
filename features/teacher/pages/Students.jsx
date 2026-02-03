import { Card as GlassCard } from "../../../ui/primitives";

export default function TeacherStudents() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Students</h2>
      <GlassCard title="Learner list">
        Connect with your cohort and track attendance.
      </GlassCard>
    </div>
  );
}

