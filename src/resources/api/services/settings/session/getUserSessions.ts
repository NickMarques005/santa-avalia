import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";
import { UserSession } from "@/features/user/types/session.types";

export const useGetUserSessions = () => {
  return useRequestQuery<Response<UserSession[]>>(
    ['settings', 'user-sessions'],
    {
      endpoint: SETTINGS_ENDPOINTS.GET_USER_SESSIONS,
      method: 'GET',
    },
    {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5, // 5 minutos
    }
  );
};
