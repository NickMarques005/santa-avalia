import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";

export const useDeleteProfilePicture = () => {
  return useRequestMutation<Response<{ avatar: string, avatarId?: string | null }>, void>({
    requestConfig: () => ({
      endpoint: SETTINGS_ENDPOINTS.DELETE_PROFILE_PICTURE,
      method: "DELETE",
    }),
  });
};