import { NavLink } from "react-router-dom";
import { courseCreatorNavItems } from "./nav.js";

export default function CourseCreatorSidebar() {
  return (
    <aside className="hidden w-56 flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 text-sm backdrop-blur-2xl shadow-glass lg:flex">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-300">
          MOH Learn
        </p>
        <h2 className="mt-2 text-lg font-semibold">Course Creator</h2>
      </div>
      <nav className="flex flex-col gap-2">
        {courseCreatorNavItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `rounded-xl px-3 py-2 transition ${
                isActive
                  ? "bg-white/15 text-white"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
