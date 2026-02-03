import React, { createContext, useContext, useMemo, useState } from "react";
import { getStoredAuth, clearStoredAuth } from "../../core/auth/sessionStorage.js";
import { loginAsRole } from "../../core/auth/authService.js";
import { defaultFlags } from "../../core/flags/featureFlags.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => getStoredAuth());

  const login = (role) => {
    const nextAuth = loginAsRole(role);
    setAuth(nextAuth);
    return nextAuth;
  };

  const logout = () => {
    clearStoredAuth();
    setAuth(null);
  };

  const value = useMemo(
    () => ({
      user: auth?.user || null,
      role: auth?.role || null,
      token: auth?.token || null,
      permissions: auth?.permissions || [],
      flags: auth?.flags || defaultFlags,
      isAuthenticated: Boolean(auth?.token),
      login,
      logout
    }),
    [auth]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
