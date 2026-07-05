import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { NOTIFICATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

export const useMarkAllNotificationsRead = () => {
  return useRequestMutation<void, Error, void>({
    requestConfig: () => ({
      endpoint: NOTIFICATION_ENDPOINTS.MARK_ALL_READ,
      method: "PATCH",
    }),
  });
};
