import { success } from "../../../core/data/requestState.js";
import { AsyncState, Card, PageHeader } from "../../../ui/primitives";

const publishingStages = [
  { id: "review", label: "Pending reviews", value: "4" },
  { id: "scheduled", label: "Scheduled releases", value: "2" },
  { id: "live", label: "Live courses", value: "18" }
];

export default function Publishing() {
  const state = success(publishingStages);

  return (
    <AsyncState status={state.status} error={state.error}>
      <div className="space-y-6 p-6">
        <PageHeader
          title="Publishing"
          subtitle="Track approvals, schedules, and live content."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {publishingStages.map((stage) => (
            <Card key={stage.id}>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                {stage.label}
              </p>
              <p className="text-3xl font-semibold text-white">{stage.value}</p>
            </Card>
          ))}
        </div>
      </div>
    </AsyncState>
  );
}
