import { Card as GlassCard } from "../../../ui/primitives";
import { useStudentDashboard } from "../hooks/useStudentDashboard.js";
import { formatDate } from "../../../utils/formatters.js";

export default function StudentAssignments() {
  const { data } = useStudentDashboard();

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Assignments</h2>
      <div className="grid gap-4">
        {data.assignments.map((assignment) => (
          <GlassCard key={assignment.id} title={assignment.title}>
            Due {formatDate(assignment.dueDate)}
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

