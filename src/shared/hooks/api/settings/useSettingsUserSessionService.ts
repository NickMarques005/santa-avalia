import {
  useGetUserSessions,
  useRevokeAllUserSessionsExceptCurrent,
  useRevokeUserSession,
} from "@/resources/api/services/settings/session";

export const useSettingsUserSessionService = () => {
  const getSessions = useGetUserSessions();
  const revokeSession = useRevokeUserSession();
  const revokeAllExceptCurrent = useRevokeAllUserSessionsExceptCurrent();

  return {
    getSessions,
    revokeSession,
    revokeAllExceptCurrent,
  };
};
