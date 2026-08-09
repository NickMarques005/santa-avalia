import { useUserSession } from "@/app/contexts/global/user/UserSessionContext";
import { UserSession } from "@/features/user/types/session.types";
import { useEffect } from "react";

interface UseUserSessionsViewResult {
  sessions: UserSession[] | null;
  sessionsLoading: boolean;
  handleDetails: (sessionId: string) => void;
}

export const useUserSessionsView = (): UseUserSessionsViewResult => {
  const { userSessions, fetchUserSessions, loadingSessions } = useUserSession();

  useEffect(() => {
    if (!userSessions) {
      fetchUserSessions(); // busca uma vez ao montar
    }
  }, [fetchUserSessions, userSessions]);

  const handleDetails = (sessionId: string) => {
    console.log("Detalhes da sessão", sessionId);
  };

  return {
    sessions: userSessions,
    sessionsLoading: loadingSessions.loading,
    handleDetails,
  };
};