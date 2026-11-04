
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";
import { EditProfileValues } from "@/features/settings/types/settingsProfile.types";

export const useUpdateProfile = () => {
  return useRequestMutation<
    Response<Partial<EditProfileValues>>,
    Partial<EditProfileValues>
  >({
    requestConfig: (values) => ({
      endpoint: SETTINGS_ENDPOINTS.UPDATE_PROFILE,
      method: "PUT",
      data: values,
    }),
  });
};
