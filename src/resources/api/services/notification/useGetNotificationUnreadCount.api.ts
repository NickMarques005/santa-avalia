import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { NOTIFICATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";

interface NotificationUnreadCountData {
  unread: number;
}

export const NOTIFICATION_UNREAD_COUNT_QUERY_KEY = [
  "notifications",
  "unread-count",
] as const;

export function useGetNotificationUnreadCount(opts?: { enabled?: boolean }) {
  return useRequestQuery<Response<NotificationUnreadCountData>>(
    [...NOTIFICATION_UNREAD_COUNT_QUERY_KEY],
    {
      endpoint: NOTIFICATION_ENDPOINTS.UNREAD_COUNT,
      method: "GET",
    },
    {
      enabled: opts?.enabled ?? true,
      staleTime: 1000 * 60 * 2,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  );
}
