import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";

export const useRevokeAllUserSessionsExceptCurrent = () => {
  return useRequestMutation<Response<null>>({
    requestConfig: () => ({
      endpoint: SETTINGS_ENDPOINTS.REVOKE_ALL_EXCEPT_CURRENT_SESSION,
      method: "DELETE",
    }),
  });
};