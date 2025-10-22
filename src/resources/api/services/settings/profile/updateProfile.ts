
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";
import { EditProfileValues } from "@/shared/types/features/settings/profile/settingsProfile.types.types";

export const useUpdateProfile = () => {
  return useRequestMutation<
    Response<Partial<EditProfileValues>>,
    EditProfileValues
  >({
    requestConfig: (values) => ({
      endpoint: SETTINGS_ENDPOINTS.UPDATE_PROFILE,
      method: "PUT",
      data: values,
    }),
  });
};
