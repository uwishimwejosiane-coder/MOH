// DEPRECATED FOR DASHBOARDS
// This layout must NOT be used for role dashboards

import { Outlet } from "react-router-dom";
import { useAuth } from "../../app/providers/AuthProvider.jsx";
import BlurBackground from "../effects/BlurBackground.jsx";
import GlassPanel from "../effects/GlassPanel.jsx";
import Header from "./Header.jsx";

export function UILayout() {

  const { role } = useAuth();

  return (
    <div className="min-h-screen text-slate-100">
      <BlurBackground />
      <div className="mx-auto flex min-h-screen max-w-6xl gap-6 px-6 py-8">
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
