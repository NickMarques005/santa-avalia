
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";

export const useDeleteAccount = () => {
  return useRequestMutation<Response<null>, void>({
    requestConfig: () => ({
      endpoint: SETTINGS_ENDPOINTS.DELETE_ACCOUNT,
      method: "DELETE",
    }),
  });
};
