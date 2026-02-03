import { Link } from "react-router-dom";
import { ROUTES } from "../constants/routes.js";
import BlurBackground from "../ui/effects/BlurBackground.jsx";
import GlassPanel from "../ui/effects/GlassPanel.jsx";

export default function NotFound() {
  return (
    <div className="min-h-screen text-slate-100">
      <BlurBackground />
      <div className="mx-auto flex min-h-screen max-w-4xl items-center px-6">
        <GlassPanel className="w-full text-center">
          <h2 className="text-2xl font-semibold text-white">Page not found</h2>
          <p className="mt-2 text-sm text-slate-200">
            The page you requested does not exist.
          </p>
          <Link
            to={ROUTES.login}
            className="mt-4 inline-flex rounded-full border border-white/20 px-4 py-2 text-sm text-white transition hover:bg-white/10"
          >
            Back to login
          </Link>
        </GlassPanel>
      </div>
    </div>
  );
}
