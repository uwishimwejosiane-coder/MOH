import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../app/providers/AuthProvider.jsx";
import { ROLES } from "../constants/roles.js";
import { getDefaultRouteForRole } from "../utils/roleUtils.js";
import BlurBackground from "../ui/effects/BlurBackground.jsx";
import GlassPanel from "../ui/effects/GlassPanel.jsx";
import { Button } from "../ui/primitives";

export default function Login() {
  const { login, isAuthenticated, role } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated && role) {
      navigate("/dashboard", { replace: true });
    }
  }, [isAuthenticated, role, navigate]);

  const handleLogin = (selectedRole) => {
    login(selectedRole);
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="min-h-screen text-slate-100">
      <BlurBackground />
      <div className="mx-auto flex min-h-screen max-w-4xl items-center px-6 py-12">
        <GlassPanel className="w-full">
          <div className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-300">
                MOH E-Learning
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-white">
                Sign in to continue
              </h1>
              <p className="mt-2 text-sm text-slate-200">
                Choose a role to preview the Moodle-inspired dashboard.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <Button onClick={() => handleLogin(ROLES.student)}>Student</Button>
              <Button onClick={() => handleLogin(ROLES.teacher)}>Teacher</Button>
              <Button onClick={() => handleLogin(ROLES.admin)}>Admin</Button>
            </div>
            {import.meta.env.DEV ? (
              <div className="space-y-3 border-t border-white/10 pt-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-300">
                  Dev roles
                </p>
                <div className="grid gap-2 sm:grid-cols-3">
                  <Button
                    onClick={() => {
                      login(ROLES.student);
                      navigate("/dashboard", { replace: true });
                    }}
                  >
                    Student
                  </Button>
                  <Button
                    onClick={() => {
                      login(ROLES.teacher);
                      navigate("/dashboard", { replace: true });
                    }}
                  >
                    Teacher
                  </Button>
                  <Button
                    onClick={() => {
                      login(ROLES.courseCreator);
                      navigate("/dashboard", { replace: true });
                    }}
                  >
                    Course Creator
                  </Button>
                  <Button
                    onClick={() => {
                      login(ROLES.manager);
                      navigate("/dashboard", { replace: true });
                    }}
                  >
                    Manager
                  </Button>
                  <Button
                    onClick={() => {
                      login(ROLES.siteAdmin);
                      navigate("/dashboard", { replace: true });
                    }}
                  >
                    Site Admin
                  </Button>
                </div>
              </div>
            ) : null}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}

