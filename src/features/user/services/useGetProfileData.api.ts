// src/resources/api/services/user/useGetProfile.api.ts
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { USER_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { AppUser } from "@/features/user/types/user.types";

/**
 * Hook que busca o profile público de um usuário via GET /user/profile/:username
 *
 * @param username - username do usuário (obrigatório para habilitar a query)
 * @param enabled - flag adicional para habilitar/desabilitar a query
 */
export const useGetProfile = (username?: string, enabled = true) => {
  return useRequestQuery<Response<AppUser>>(
    // queryKey
    ["profile", username],
    {
      endpoint: USER_ENDPOINTS.GET_PROFILE,
      method: "GET",
      pathParams: username, // parametro na rota de requisição
    },
    {
      enabled: Boolean(username) && enabled,
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 2,
    }
  );
};