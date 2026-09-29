import { useCallback } from "react";
import { LuCheck } from "react-icons/lu";
import {
  NotificationData,
  NotificationType,
  InviteStatus,
  EventInvitationNotificationData,
  EventEntryRequestNotificationData,
} from "@/features/notifications/types/notification.types";
import {
  NotificationCardProps,
  NotificationCardStatusBadge,
} from "@/features/notifications/components/NotificationCard/types";
import { useEventInvitationNotificationActions } from "./actions/useEventInvitationNotificationActions";
import { useEventEntryRequestNotificationActions } from "./actions/useEventEntryRequestNotificationActions";

type NotificationCardActionProps = Pick<
  NotificationCardProps,
  "primaryAction" | "secondaryAction" | "dropdownOptions" | "onDropdownOptionClick" | "statusBadge"
>;

interface UseNotificationCardActionsParams {
  onMarkAsRead: (id: string) => void;
}

// Notificações antigas (criadas antes do backend passar a enviar
// `inviteStatus`) não têm esse campo — tratamos como "pending" por padrão.
function resolveInviteStatus(inviteStatus: InviteStatus | undefined): InviteStatus {
  return inviteStatus ?? "pending";
}

function resolveInviteStatusBadge(
  type: "event_invitation" | "event_entry_request",
  inviteStatus: InviteStatus,
): NotificationCardStatusBadge | null {
  if (inviteStatus === "accepted") return { label: "Aceito", tone: "success" };
  if (inviteStatus === "rejected") return { label: "Recusado", tone: "danger" };
  if (inviteStatus === "cancelled") {
    return {
      label: type === "event_invitation" ? "Convite Cancelado" : "Solicitação Cancelada",
      tone: "neutral",
    };
  }
  return null;
}

// Hook central que resolve, para cada notificação, quais ações (botões
// primário/secundário, dropdown ou badge de status) o NotificationCard deve
// exibir. Cada funcionalidade específica (ex.: aceitar/recusar convite,
// aprovar/recusar solicitação de entrada) vive em seu próprio hook em
// `hooks/actions/` — este apenas os compõe e decide qual se aplica a cada
// notificação.
export function useNotificationCardActions({
  onMarkAsRead,
}: UseNotificationCardActionsParams) {
  const eventInvitation = useEventInvitationNotificationActions({
    onMarkAsRead,
  });
  const eventEntryRequest = useEventEntryRequestNotificationActions({
    onMarkAsRead,
  });

  const getCardActionProps = useCallback(
    (notification: NotificationData): NotificationCardActionProps => {
      const type: NotificationType = notification.properties.type;

      if (type === "event_invitation") {
        const content = notification.properties
          .content as EventInvitationNotificationData;
        const inviteStatus = resolveInviteStatus(content.inviteStatus);

        if (inviteStatus !== "pending") {
          const statusBadge = resolveInviteStatusBadge(type, inviteStatus);
          return statusBadge ? { statusBadge } : {};
        }

        if (!notification.requiresAction || notification.read) return {};

        return {
          primaryAction: {
            label: "Aceitar",
            onClick: () => eventInvitation.acceptInvitation(notification.id, content),
            loading: eventInvitation.isAccepting,
          },
          secondaryAction: {
            label: "Recusar",
            onClick: () => eventInvitation.rejectInvitation(notification.id, content),
            loading: eventInvitation.isRejecting,
          },
        };
      }

      if (type === "event_entry_request") {
        const content = notification.properties
          .content as EventEntryRequestNotificationData;
        const inviteStatus = resolveInviteStatus(content.inviteStatus);

        if (inviteStatus !== "pending") {
          const statusBadge = resolveInviteStatusBadge(type, inviteStatus);
          return statusBadge ? { statusBadge } : {};
        }

        if (!notification.requiresAction || notification.read) return {};

        return {
          primaryAction: {
            label: "Aceitar",
            onClick: () =>
              eventEntryRequest.approveEntryRequest(notification.id, content),
            loading: eventEntryRequest.isApproving,
          },
          secondaryAction: {
            label: "Recusar",
            onClick: () =>
              eventEntryRequest.rejectEntryRequest(notification.id, content),
            loading: eventEntryRequest.isRejecting,
          },
        };
      }

      if (!notification.requiresAction || notification.read) return {};

      // Demais tipos que requerem ação manual: dropdown genérico para
      // marcar como lida.
      return {
        dropdownOptions: [
          { value: "mark_read", label: "Marcar como lida", icon: LuCheck },
        ],
        onDropdownOptionClick: (value) => {
          if (value === "mark_read") onMarkAsRead(notification.id);
        },
      };
    },
    [eventInvitation, eventEntryRequest, onMarkAsRead],
  );

  return { getCardActionProps };
}
