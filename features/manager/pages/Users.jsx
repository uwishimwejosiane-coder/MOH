import { useMemo, useState } from "react";
import { success } from "../../../core/data/requestState.js";
import { EmptyState, FilterBar } from "../../../ui/composites";
import { AsyncState, PageHeader, TableLayout } from "../../../ui/primitives";

const placeholderUsers = [
  {
    id: "u-1",
    name: "Amina Farouk",
    email: "amina.farouk@moh.gov",
    role: "Instructor",
    status: "Active"
  },
  {
    id: "u-2",
    name: "Omar Saeed",
    email: "omar.saeed@moh.gov",
    role: "Manager",
    status: "Pending"
  },
  {
    id: "u-3",
    name: "Lina Haddad",
    email: "lina.haddad@moh.gov",
    role: "Student",
    status: "Active"
  }
];

export default function ManagerUsers() {
  const [state] = useState(success(placeholderUsers));
  const [query, setQuery] = useState("");

  const users = state.data || [];
  const trimmedQuery = query.trim().toLowerCase();
  const filteredUsers = useMemo(() => {
    if (!trimmedQuery) {
      return users;
    }
    return users.filter((user) => {
      const name = (user?.name || "").toLowerCase();
      const email = (user?.email || "").toLowerCase();
      return name.includes(trimmedQuery) || email.includes(trimmedQuery);
    });
  }, [users, trimmedQuery]);

  const rows = filteredUsers.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status
  }));

  return (
    <AsyncState status={state.status} error={state.error}>
      <div className="space-y-6">
        <PageHeader
          title="Users"
          subtitle="Manage access, roles, and activity status."
        />

        <TableLayout
          title="Directory"
          actions={
            <FilterBar
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter by name or email"
            />
          }
          columns={[
            { key: "name", header: "Name" },
            { key: "email", header: "Email" },
            { key: "role", header: "Role" },
            { key: "status", header: "Status" }
          ]}
          rows={rows}
          emptyText={
            <EmptyState
              title="No users found"
              description="Try adjusting your search to find a user."
            />
          }
        />
      </div>
    </AsyncState>
  );
}
