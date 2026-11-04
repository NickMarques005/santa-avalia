import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { NOTIFICATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

export const useMarkAllNotificationsRead = () => {
  // Com `eventId`, marca só os avisos daquele evento (painel do live); sem ele, os da lista global.
  return useRequestMutation<void, Error, { eventId?: string } | undefined>({
    requestConfig: (vars) => ({
      endpoint: NOTIFICATION_ENDPOINTS.MARK_ALL_READ,
      method: "PATCH",
      queryParams: vars?.eventId ? { eventId: vars.eventId } : undefined,
    }),
  });
};
