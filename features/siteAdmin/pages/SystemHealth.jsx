import { success } from "../../../core/data/requestState.js";
import { AsyncState, Card, PageHeader } from "../../../ui/primitives";

const healthBlocks = [
  { id: "api", label: "API latency", value: "210ms", detail: "Last 24 hours" },
  { id: "jobs", label: "Queue backlog", value: "4 jobs", detail: "Within target" },
  { id: "storage", label: "Storage usage", value: "68%", detail: "4.2 TB used" }
];

export default function SiteAdminSystemHealth() {
  const state = success(healthBlocks);

  return (
    <AsyncState status={state.status} error={state.error}>
      <div className="space-y-6 p-6">
        <PageHeader
          title="System Health"
          subtitle="Current operational health and capacity signals."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {healthBlocks.map((block) => (
            <Card key={block.id}>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                {block.label}
              </p>
              <p className="text-3xl font-semibold text-white">{block.value}</p>
              <p className="text-xs text-slate-300">{block.detail}</p>
            </Card>
          ))}
        </div>
      </div>
    </AsyncState>
  );
}
