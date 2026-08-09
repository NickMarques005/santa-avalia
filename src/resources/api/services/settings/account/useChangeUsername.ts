
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";
import { ChangeUsernameValues } from "@/features/settings/types/settingsAccount.types";

export const useChangeUsername = () => {
  return useRequestMutation<Response<null>, ChangeUsernameValues>({
    requestConfig: (data) => ({
      endpoint: SETTINGS_ENDPOINTS.CHANGE_USERNAME,
      method: "PATCH",
      data,
    }),
  });
};