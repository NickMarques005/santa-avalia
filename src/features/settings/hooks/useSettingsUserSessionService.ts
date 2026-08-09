import {
  useGetUserSessions,
  useRevokeAllUserSessionsExceptCurrent,
  useRevokeUserSession,
} from "@/features/settings/services/session";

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
