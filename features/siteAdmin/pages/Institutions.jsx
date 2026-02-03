import { success } from "../../../core/data/requestState.js";
import { AsyncState, PageHeader, TableLayout } from "../../../ui/primitives";

const columns = [
  { key: "name", header: "Institution" },
  { key: "region", header: "Region" },
  { key: "status", header: "Status" }
];

const rows = [
  { id: "inst-1", name: "Central Health Institute", region: "Riyadh", status: "Active" },
  { id: "inst-2", name: "North Clinical Academy", region: "Tabuk", status: "Onboarding" },
  { id: "inst-3", name: "Coastal Medical College", region: "Jeddah", status: "Active" }
];

export default function SiteAdminInstitutions() {
  const state = success(rows);

  return (
    <AsyncState status={state.status} error={state.error}>
      <div className="space-y-6 p-6">
        <PageHeader
          title="Institutions"
          subtitle="Manage partner institutions and onboarding status."
        />
        <TableLayout title="Institution directory" columns={columns} rows={rows} />
      </div>
    </AsyncState>
  );
}
