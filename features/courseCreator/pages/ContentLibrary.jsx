import { success } from "../../../core/data/requestState.js";
import { AsyncState, PageHeader, TableLayout } from "../../../ui/primitives";

const columns = [
  { key: "title", header: "Title" },
  { key: "type", header: "Type" },
  { key: "status", header: "Status" }
];

const rows = [
  { id: "lib-1", title: "Patient Safety Basics", type: "Module", status: "Approved" },
  { id: "lib-2", title: "Infection Control Checklist", type: "Checklist", status: "Draft" },
  { id: "lib-3", title: "Clinical Documentation", type: "Video", status: "In review" }
];

export default function ContentLibrary() {
  const state = success(rows);

  return (
    <AsyncState status={state.status} error={state.error}>
      <div className="space-y-6 p-6">
        <PageHeader
          title="Content Library"
          subtitle="Reusable learning assets for course creation."
        />
        <TableLayout title="Library assets" columns={columns} rows={rows} />
      </div>
    </AsyncState>
  );
}
