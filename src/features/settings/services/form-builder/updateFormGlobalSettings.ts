import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";
import {
  FormGlobalSettings,
  UpdateFormGlobalSettingsValues,
} from "@/features/settings/types/formGlobalSettings.types";

export const useUpdateFormGlobalSettings = () => {
  return useRequestMutation<Response<FormGlobalSettings>, UpdateFormGlobalSettingsValues>({
    requestConfig: (values) => ({
      endpoint: SETTINGS_ENDPOINTS.UPDATE_FORM_GLOBAL_SETTINGS,
      method: "PATCH",
      data: values,
    }),
  });
};
