import { Card as GlassCard } from "../../../ui/primitives";
import { useStudentDashboard } from "../hooks/useStudentDashboard.js";

export default function StudentGrades() {
  const { data } = useStudentDashboard();

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Grades</h2>
      <div className="grid gap-4">
        {data.grades.map((grade) => (
          <GlassCard key={grade.id} title={grade.title}>
            {grade.value}
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

