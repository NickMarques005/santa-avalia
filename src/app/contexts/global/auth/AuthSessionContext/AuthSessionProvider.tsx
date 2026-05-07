import { useState } from "react";
import { AuthSessionContext } from "./AuthSessionContext";
import { AuthSessionContextType } from "./types";
import { useUserService } from "@/shared/hooks/api/user/useUserService";

export const AuthSessionProvider = ({ children }: { children: React.ReactNode }) => {
  const [isSessionExpired, setSessionExpired] = useState(false);
  const { checkCurrentUserSession } = useUserService();

  const activateSessionExpiration = () => {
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

  const value: AuthSessionContextType = {
    isSessionExpired,
    setSessionExpired,
    handleCheckSession,
    activateSessionExpiration
  };

  return (
    <AuthSessionContext.Provider value={value}>
      {children}
    </AuthSessionContext.Provider>
  );
};
