"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { getSession, clearSession } from "@/lib/session-store";

const AuthContext = createContext<any>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      // 1️⃣ Try backend (will fail in dummy mode)
      try {
        const { data } = await api.get("/auth/me");
        setUser(data);
        setLoading(false);
        return;
      } catch {}

      // 2️⃣ Fallback session (dummy login)
      const session = await getSession();
      if (session?.role) {
        setUser({
          id: "fallback",
          role: session.role,
          tenantType: "PLATFORM",
        });
      }

      setLoading(false);
    })();
  }, []);

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {}

    clearSession();
    setUser(null);
    window.location.href = "/auth/login";
  };

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuthContext = () => useContext(AuthContext);
