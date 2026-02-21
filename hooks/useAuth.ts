import { useAuthContext } from "@/context/AuthContext";

export const useAuth = () => {
  const { user, loading, logout } = useAuthContext();

  return {
    user,
    role: user?.role,
    tenantType: user?.tenantType,
    isAuthenticated: !!user,
    loading,
    logout,
  };
};
