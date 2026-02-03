import { NavLink } from "react-router-dom";
import { Card } from "../../../ui/primitives";
import { teacherNavItems } from "./nav.js";

export default function TeacherSidebar() {
  return (
    <Card title="Teacher">
      <nav className="flex flex-col gap-2">
        {teacherNavItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `rounded-xl px-3 py-2 transition ${
                isActive
                  ? "bg-brand-primary/10 text-text-0"
                  : "text-text-1 hover:bg-brand-primary/10 hover:text-text-0"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </Card>
  );
}
