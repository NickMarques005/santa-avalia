
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";
import { ResponseGetLoginProvidersValues } from "@/shared/types/features/settings/login-methods/settingsLoginMethods.types.types";

export const useGetLoginProviders = () => {
  return useRequestQuery<Response<ResponseGetLoginProvidersValues>>(
    ['settings', 'login-methods'],
    {
      endpoint: SETTINGS_ENDPOINTS.GET_LOGIN_PROVIDERS,
      method: 'GET',
    },
    {
      refetchOnWindowFocus: false,
      retry: 2,
      staleTime: 1000 * 60 * 3,
    }
  );
};
