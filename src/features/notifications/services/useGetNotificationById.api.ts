import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { NOTIFICATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { NotificationData } from "@/features/notifications/types/notification.types";
import type { Response } from "@/shared/types/api/response.types";

export function useGetNotificationById(id: string | undefined) {
  return useRequestQuery<Response<NotificationData>>(
    ["notifications", "detail", id ?? ""],
    { endpoint: NOTIFICATION_ENDPOINTS.DETAIL(id ?? ""), method: "GET" },
    {
      enabled: !!id,
      retry: false,
      refetchOnWindowFocus: false,
    },
  );
}
