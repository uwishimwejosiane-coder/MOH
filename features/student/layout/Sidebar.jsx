import { NavLink } from "react-router-dom";

const links = [
  { label: "Overview", to: "/dashboard/student" },
  { label: "Courses", to: "/dashboard/student/courses" },
  { label: "Assignments", to: "/dashboard/student/assignments" },
  { label: "Grades", to: "/dashboard/student/grades" }
];

export default function StudentSidebar() {
  return (
    <nav className="p-4 space-y-2">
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
                : "text-text-1 hover:bg-surface-1"
            ].join(" ")
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
