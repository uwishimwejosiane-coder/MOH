import { setStoredAuth } from "./sessionStorage.js";
import { ROLES } from "../../constants/roles.js";

export function loginAsRole(role) {
  const knownRoles = Object.values(ROLES);
  const safeRole = knownRoles.includes(role) ? role : ROLES.student;
  const auth = {
    token: `demo-token-${safeRole}`,
    role: safeRole,
    user: {
      id: crypto.randomUUID?.() || String(Date.now()),
      name: "Demo User",
      role: safeRole
    }
  };

  setStoredAuth(auth);
  return auth;
}
