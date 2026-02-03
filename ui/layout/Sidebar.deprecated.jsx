// DEPRECATED: do not use for role dashboards
import { NavLink } from "react-router-dom";

const links = [
  { label: "UI-Overview", to: "/dashboard/student" },
  { label: "UI-Courses", to: "/dashboard/student/courses" },
  { label: "UI-Assignments", to: "/dashboard/student/assignments" },
  { label: "UI-Grades", to: "/dashboard/student/grades" }
];

export default function StudentSidebar() {
  return (
    <nav className="p-4 space-y-2">
      <div className="p-2 text-xs bg-brand-secondary/20">UI SIDEBAR ACTIVE</div>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end
          className={({ isActive }) =>
            [
              "block rounded-xl px-3 py-2 text-sm transition",
              isActive
                ? "bg-brand-primary/10 text-text-0 border border-border-0"
                : "text-text-1 hover:bg-surface-0"
            ].join(" ")
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
