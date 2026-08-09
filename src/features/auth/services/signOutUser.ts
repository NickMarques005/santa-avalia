import { AUTH_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { Response } from "@/shared/types/api/response.types";

export const useSignOutUser = () => {
  return useRequestMutation<Response<null>>({
    requestConfig: () => ({
      endpoint: AUTH_ENDPOINTS.SIGN_OUT,
      method: 'POST',
    }),
  });
}