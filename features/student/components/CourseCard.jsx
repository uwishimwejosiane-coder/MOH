import ProgressBar from "../../../ui/common/ProgressBar.jsx";
import GlassPanel from "../../../ui/effects/GlassPanel.jsx";

export default function CourseCard({ course }) {
  return (
    <GlassPanel className="flex flex-col gap-3">
      <div>
        <h4 className="text-lg font-semibold">{course.title}</h4>
        <p className="text-xs text-slate-300">Course ID: {course.id}</p>
      </div>
      <ProgressBar value={course.progress} />
    </GlassPanel>
  );
}
