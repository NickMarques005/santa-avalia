import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { NOTIFICATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { NOTIFICATIONS_QUERY_KEY } from "./useGetNotifications.api";
import { NOTIFICATION_UNREAD_COUNT_QUERY_KEY } from "./useGetNotificationUnreadCount.api";

interface MarkEventProgressSeenPayload {
  eventId: string;
  progressKeys: string[];
}

/** Marca como lidos os avisos de marco/fase cujo toast já foi exibido. */
export const useMarkEventProgressSeen = () => {
  const queryClient = useQueryClient();
  return useRequestMutation<void, Error, MarkEventProgressSeenPayload>({
    requestConfig: (payload) => ({
      endpoint: NOTIFICATION_ENDPOINTS.EVENT_PROGRESS_SEEN,
      method: "PATCH",
      data: payload,
    }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [...NOTIFICATIONS_QUERY_KEY] });
      void queryClient.invalidateQueries({ queryKey: [...NOTIFICATION_UNREAD_COUNT_QUERY_KEY] });
    },
  });
};
