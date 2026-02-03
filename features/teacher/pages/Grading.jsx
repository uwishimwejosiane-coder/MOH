import { Card as GlassCard } from "../../../ui/primitives";

export default function TeacherGrading() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Grading</h2>
      <GlassCard title="Batch grading">
        Review submissions and publish feedback to students.
      </GlassCard>
    </div>
  );
}

