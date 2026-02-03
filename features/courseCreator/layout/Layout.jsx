import { Outlet } from "react-router-dom";
import BlurBackground from "../../../ui/effects/BlurBackground.jsx";
import GlassPanel from "../../../ui/effects/GlassPanel.jsx";
import Header from "../../../ui/layout/Header.jsx";
import CourseCreatorSidebar from "./Sidebar.jsx";

export default function CourseCreatorLayout() {
  return (
    <div className="min-h-screen text-slate-100">
      <BlurBackground />
      <div className="mx-auto flex min-h-screen max-w-6xl gap-6 px-6 py-8">
        <CourseCreatorSidebar />
        <div className="flex flex-1 flex-col gap-6">
          <Header />
          <GlassPanel className="flex-1">
            <Outlet />
          </GlassPanel>
        </div>
      </div>
    </div>
  );
}
