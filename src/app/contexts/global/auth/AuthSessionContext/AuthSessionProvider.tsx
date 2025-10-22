import { useState } from "react";
import { AuthSessionContext } from "./AuthSessionContext";
import { AuthSessionContextType } from "./types";
import { useUserService } from "@/shared/hooks/api/user/useUserService";
import { useIdleSessionChecker } from "@/shared/hooks/session/useIdleSessionChecker";

export const AuthSessionProvider = ({ children }: { children: React.ReactNode }) => {
  const [isSessionExpired, setSessionExpired] = useState(false);
  const { checkCurrentUserSession } = useUserService();

  const handleSessionExpired = () => {
    setSessionExpired(true);
  };

  const handleCheckSession = async () => {
    try {
      const result = await checkCurrentUserSession();
      return !result.isError;
    } catch {
      return false;
    }
  };

  useIdleSessionChecker({
    onSessionExpired: handleSessionExpired,
    checkSession: handleCheckSession,
  });

  const value: AuthSessionContextType = {
    isSessionExpired,
    setSessionExpired,
  };

  return (
    <AuthSessionContext.Provider value={value}>
      {children}
    </AuthSessionContext.Provider>
  );
};
