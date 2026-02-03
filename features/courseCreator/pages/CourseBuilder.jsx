import { success } from "../../../core/data/requestState.js";
import { AsyncState, Card, PageHeader } from "../../../ui/primitives";

const builderSteps = [
  { id: "outline", title: "Outline", description: "Define modules and learning goals." },
  { id: "content", title: "Content", description: "Draft lessons and activities." },
  { id: "review", title: "Review", description: "Validate readiness and compliance." }
];

export default function CourseBuilder() {
  const state = success(builderSteps);

  return (
    <AsyncState status={state.status} error={state.error}>
      <div className="space-y-6 p-6">
        <PageHeader
          title="Course Builder"
          subtitle="Plan, assemble, and refine course materials."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {builderSteps.map((step) => (
            <Card key={step.id}>
              <p className="text-sm font-semibold text-white">{step.title}</p>
              <p className="text-xs text-slate-300">{step.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </AsyncState>
  );
}
