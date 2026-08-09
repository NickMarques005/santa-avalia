import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";

export const useRevokeUserSession = () => {
  return useRequestMutation<Response<null>, { sessionId: string }>({
    requestConfig: ({ sessionId }) => ({
      endpoint: SETTINGS_ENDPOINTS.REVOKE_USER_SESSION,
      method: "DELETE",
      pathParams: sessionId
    }),
  });
};