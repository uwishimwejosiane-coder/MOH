import { success } from "../../../core/data/requestState.js";
import { AsyncState, PageHeader, TableLayout } from "../../../ui/primitives";

const columns = [
  { key: "time", header: "Time" },
  { key: "actor", header: "Actor" },
  { key: "action", header: "Action" },
  { key: "status", header: "Status" }
];

const rows = [
  {
    id: "log-1",
    time: "09:14 AM",
    actor: "System",
    action: "Institution sync completed",
    status: "Success"
  },
  {
    id: "log-2",
    time: "08:42 AM",
    actor: "Admin user",
    action: "User access updated",
    status: "Success"
  },
  {
    id: "log-3",
    time: "08:05 AM",
    actor: "System",
    action: "Audit export queued",
    status: "Queued"
  }
];

export default function SiteAdminAuditLogs() {
  const state = success(rows);

  return (
    <AsyncState status={state.status} error={state.error}>
      <div className="space-y-6 p-6">
        <PageHeader
          title="Audit Logs"
          subtitle="Recent administrative actions and system events."
        />
        <TableLayout title="Recent activity" columns={columns} rows={rows} />
      </div>
    </AsyncState>
  );
}
