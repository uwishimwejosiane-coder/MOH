import { PageHeader, TableLayout } from "../../../ui/primitives";

const columns = [
  { key: "metric", header: "Metric" },
  { key: "value", header: "Value" }
];

const rows = [
  { id: "active-users", metric: "Active users", value: "1,248" },
  { id: "pending-approvals", metric: "Pending approvals", value: "18" },
  { id: "courses-in-review", metric: "Courses in review", value: "7" }
];

export default function ManagerDashboard() {
  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Manager Overview"
        subtitle="Quick look at operations and platform activity."
      />
      <TableLayout title="Quick stats" columns={columns} rows={rows} />
    </div>
  );
}
