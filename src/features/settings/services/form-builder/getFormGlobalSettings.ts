import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";
import { FormGlobalSettings } from "@/features/settings/types/formGlobalSettings.types";

export const useGetFormGlobalSettings = () => {
  return useRequestQuery<Response<FormGlobalSettings>>(
    ["settings", "form-global-settings"],
    {
      endpoint: SETTINGS_ENDPOINTS.GET_FORM_GLOBAL_SETTINGS,
      method: "GET",
    },
    {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5, // 5 minutos
    },
  );
};
