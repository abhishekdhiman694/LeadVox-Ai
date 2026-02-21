"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Protected({
  children,
  allow,
}: {
  children: React.ReactNode;
  allow: string[];
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || !allow.includes(user.role))) {
      router.replace("/auth/login");
    }
  }, [user, loading]);

  if (loading) return null;

  return <>{children}</>;
}
