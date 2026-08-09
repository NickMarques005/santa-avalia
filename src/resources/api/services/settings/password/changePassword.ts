import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";
import { ChangePasswordValues } from "@/features/settings/types/settingsPassword.types";

export const useChangePassword = () => {
  return useRequestMutation<Response<null>, ChangePasswordValues>({
    requestConfig: (data) => ({
      endpoint: SETTINGS_ENDPOINTS.CHANGE_PASSWORD,
      method: "PATCH",
      data,
    }),
  });
};