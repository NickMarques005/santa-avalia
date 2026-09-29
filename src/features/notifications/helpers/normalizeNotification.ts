import {
  NotificationData,
  EventInvitationNotificationData,
  EventEntryRequestNotificationData,
} from "@/features/notifications/types/notification.types";

// Convites/solicitações de entrada resolvidos (inviteStatus !== "pending")
// nunca mais têm ação pendente, independente do que `requiresAction` diga —
// corrige aqui pra não depender do backend já ter sido atualizado pra
// mandar requiresAction: false nesse caso.
export function normalizeNotification(notification: NotificationData): NotificationData {
  const { type } = notification.properties;

  if (type !== "event_invitation" && type !== "event_entry_request") {
    return notification;
  }

  const content = notification.properties.content as
    | EventInvitationNotificationData
    | EventEntryRequestNotificationData;
  const inviteStatus = content.inviteStatus ?? "pending";

  if (inviteStatus === "pending" || !notification.requiresAction) {
    return notification;
  }

  return { ...notification, requiresAction: false };
}
