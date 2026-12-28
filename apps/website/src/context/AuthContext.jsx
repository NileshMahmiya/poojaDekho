"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { authService } from "@/services/auth.service";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  // In-memory only: never persisted to localStorage
  const [resetSession, setResetSession] = useState({
    email: "",
    resetToken: "",
  });

  const refreshUser = useCallback(async () => {
    try {
      const data = await authService.getMe();
      setUser(data?.user || null);
      return data?.user || null;
    } catch {
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = useCallback(async (credentials) => {
    const data = await authService.login(credentials);
    setUser(data?.user || null);
    return data;
  }, []);

  const register = useCallback(async (payload) => {
    return authService.signUp(payload);
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      setUser(null);
    }
  }, []);

  const clearResetSession = useCallback(() => {
    setResetSession({ email: "", resetToken: "" });
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin:
        String(user?.userType || user?.role || "").toLowerCase() === "admin",
      loading,
      login,
      register,
      logout,
      refreshUser,
      resetSession,
      setResetSession,
      clearResetSession,
    }),
    [
      user,
      loading,
      login,
      register,
      logout,
      refreshUser,
      resetSession,
      clearResetSession,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
