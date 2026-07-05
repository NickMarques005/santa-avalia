import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { NOTIFICATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

interface MarkBatchReadPayload {
  ids: string[];
}

export const useMarkBatchNotificationsRead = () => {
  return useRequestMutation<void, Error, MarkBatchReadPayload>({
    requestConfig: (payload) => ({
      endpoint: NOTIFICATION_ENDPOINTS.MARK_BATCH_READ,
      method: "PATCH",
      data: payload,
    }),
  });
};
