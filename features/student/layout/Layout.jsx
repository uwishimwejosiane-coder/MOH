import { Outlet } from "react-router-dom";
import StudentHeader from "./Header.jsx";
import StudentSidebar from "./Sidebar.jsx";

export default function StudentLayout() {
  return (
    <div className="min-h-screen bg-surface-1 flex">
      <aside className="h-screen w-64 shrink-0 overflow-y-auto border-r border-border-0 bg-surface-0">
        <StudentSidebar />
      </aside>

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-6xl p-6 space-y-6">
          <StudentHeader />
          <Outlet />
        </div>
      </div>
    </div>
  );
}
