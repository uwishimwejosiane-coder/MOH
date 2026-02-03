import { useLocation } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider.jsx";
import { Button } from "../../../ui/primitives";
import { teacherNavItems } from "./nav.js";

function getTitle(pathname) {
  const match = teacherNavItems.find((item) => item.to === pathname);
  return match ? match.label : "Dashboard";
}

export default function TeacherHeader() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const title = getTitle(location.pathname);

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border-0 bg-surface-0 px-6 py-4 shadow-glass">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-text-1">Teacher</p>
        <h1 className="text-2xl font-semibold text-text-0">{title}</h1>
      </div>
      <div className="flex items-center gap-3 text-sm text-text-1">
        <span>{user?.name || "Demo User"}</span>
        <Button variant="ghost" onClick={logout}>
          Log out
        </Button>
      </div>
    </header>
  );
}
