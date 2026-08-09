import { Response } from "@/shared/types/api/response.types";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { AUTH_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

export function useValidateResetPasswordToken() {
  return useRequestMutation<Response<null>, string>({
    requestConfig: (token) => ({
      endpoint: AUTH_ENDPOINTS.VALIDATE_RESET_PASSWORD_TOKEN,
      method: "GET",
      queryParams: { token },
    }),
  });
}
