import { useQueryClient } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { NOTIFICATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { NotificationData } from "../types/notification.types";
import { NOTIFICATIONS_QUERY_KEY } from "./useGetNotifications.api";
import { NOTIFICATION_UNREAD_COUNT_QUERY_KEY } from "./useGetNotificationUnreadCount.api";

/** Gatilhos que viram popup (ver backend `popupNotifications.service`). */
export const POPUP_TRIGGERS = [
  "presentation_started",
  "presentation_finished",
  "results_published",
  "account_role_changed",
  "event_completed",
  "event_schedule_changed",
] as const;
export type PopupTrigger = (typeof POPUP_TRIGGERS)[number];

/** Evento encerrado: no horário (event_completed) ou antes (event_schedule_changed marcado no metadata). */
export const isEventClosedNotification = (n: NotificationData) =>
  n.trigger === "event_completed" ||
  (n.trigger === "event_schedule_changed" && n.properties.content.metadata?.popup === "event_closed");

/** Evento cancelado (event_schedule_changed marcado no metadata). */
export const isEventCancelledNotification = (n: NotificationData) =>
  n.trigger === "event_schedule_changed" && n.properties.content.metadata?.popup === "event_cancelled";

export const isPopupNotification = (n: NotificationData): n is NotificationData & { trigger: PopupTrigger } =>
  (POPUP_TRIGGERS as readonly string[]).includes(n.trigger) &&
  // Prorrogação também é event_schedule_changed: só encerramento e cancelamento viram popup.
  (n.trigger !== "event_schedule_changed" || isEventClosedNotification(n) || isEventCancelledNotification(n));

/** Catch-up: avisos em popup ainda não vistos (refaz ao voltar para a aba). */
export function useGetUnseenPopupNotifications(userId: string | undefined) {
  return useRequestQuery<Response<NotificationData[]>>(
    ["notifications", "popups", "unseen", userId],
    { endpoint: NOTIFICATION_ENDPOINTS.POPUPS_UNSEEN, method: "GET" },
    {
      enabled: !!userId,
      staleTime: 1000 * 30,
      retry: 1,
      refetchOnWindowFocus: true,
    },
  );
}

/** Dispensar o popup = marcar o aviso como lido (o sino deixa de contar). */
export const useMarkPopupNotificationSeen = () => {
  const queryClient = useQueryClient();
  return useRequestMutation<void, Error, { ids: string[] }>({
    requestConfig: (payload) => ({
      endpoint: NOTIFICATION_ENDPOINTS.MARK_BATCH_READ,
      method: "PATCH",
      data: payload,
    }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [...NOTIFICATIONS_QUERY_KEY] });
      void queryClient.invalidateQueries({ queryKey: [...NOTIFICATION_UNREAD_COUNT_QUERY_KEY] });
    },
  });
};
