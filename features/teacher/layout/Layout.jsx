import { Outlet } from "react-router-dom";
import BlurBackground from "../../../ui/effects/BlurBackground.jsx";
import { Card } from "../../../ui/primitives";
import TeacherHeader from "./Header.jsx";
import TeacherSidebar from "./Sidebar.jsx";

export default function TeacherLayout() {
  return (
    <div className="min-h-screen text-text-0">
      <BlurBackground />
      <div className="mx-auto flex min-h-screen max-w-6xl gap-6 px-6 py-8">
        <div className="hidden w-56 lg:block">
          <TeacherSidebar />
        </div>
        <div className="flex flex-1 flex-col gap-6">
          <TeacherHeader />
          <Card>
            <Outlet />
          </Card>
        </div>
      </div>
    </div>
  );
}
