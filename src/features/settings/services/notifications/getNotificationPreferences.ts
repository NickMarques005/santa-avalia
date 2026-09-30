import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";
import { NotificationPreferences } from "@/features/settings/types/notificationPreferences.types";

export const NOTIFICATION_PREFERENCES_QUERY_KEY = ["settings", "notification-preferences"] as const;

export const useGetNotificationPreferences = () => {
  return useRequestQuery<Response<NotificationPreferences>>(
    [...NOTIFICATION_PREFERENCES_QUERY_KEY],
    {
      endpoint: SETTINGS_ENDPOINTS.GET_NOTIFICATION_PREFERENCES,
      method: "GET",
    },
    {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5, // 5 minutos
    },
  );
};
