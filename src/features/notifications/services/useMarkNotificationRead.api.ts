import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { NOTIFICATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

export const useMarkNotificationRead = () => {
  return useRequestMutation<void, Error, string>({
    requestConfig: (id) => ({
      endpoint: NOTIFICATION_ENDPOINTS.MARK_READ(id),
      method: "PATCH",
    }),
  });
};
