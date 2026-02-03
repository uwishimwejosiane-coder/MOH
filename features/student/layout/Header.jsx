import { useAuth } from "../../../app/providers/AuthProvider.jsx";
import { Button } from "../../../ui/primitives";

export default function StudentHeader() {
  const { user, logout } = useAuth();
  const name = user?.name || "Demo User";

  return (
    <header className="flex items-center justify-between">
      <h1 className="text-xl font-semibold text-text-0">My Dashboard</h1>
      <div className="flex items-center gap-3">
        <span className="text-sm text-text-1">{name}</span>
        <Button size="sm" variant="secondary" onClick={logout}>
          Log out
        </Button>
      </div>
    </header>
  );
}
