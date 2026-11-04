import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";
import { UserSession } from "@/features/user/types/session.types";

export const USER_SESSIONS_QUERY_KEY = ["settings", "user-sessions"] as const;

export const useGetUserSessions = () => {
  return useRequestQuery<Response<UserSession[]>>(
    [...USER_SESSIONS_QUERY_KEY],
    {
      endpoint: SETTINGS_ENDPOINTS.GET_USER_SESSIONS,
      method: 'GET',
    },
    {
      refetchOnWindowFocus: true, // voltar para a aba atualiza a lista (sem polling)
      staleTime: 1000 * 30,
    }
  );
};
