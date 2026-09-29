import { useCallback } from "react";
import { useAcceptInvitation } from "@/features/events/services/useAcceptInvitation.api";
import { useRejectInvitation } from "@/features/events/services/useRejectInvitation.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { EventEntryRequestNotificationData } from "@/features/notifications/types/notification.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

interface UseEventEntryRequestNotificationActionsParams {
  onMarkAsRead: (id: string) => void;
}

// Trata aprovar/recusar solicitação de entrada em evento a partir de uma
// notificação do tipo "event_entry_request" (recebida pelos organizadores).
// Usa os mesmos endpoints accept/reject de convite — o backend resolve
// ambos por invitationId.
export function useEventEntryRequestNotificationActions({
  onMarkAsRead,
}: UseEventEntryRequestNotificationActionsParams) {
  const { success, error: toastError } = useRequestToast();
  const acceptInvitationMutation = useAcceptInvitation();
  const rejectInvitationMutation = useRejectInvitation();

  const approveEntryRequest = useCallback(
    async (notificationId: string, content: EventEntryRequestNotificationData) => {
      try {
        await acceptInvitationMutation.mutateAsync({
          eventId: content.eventId,
          invitationId: content.invitationId,
        });
        success(`${content.requestedBy.name} agora é membro de "${content.eventName}"`, "Solicitação aprovada com sucesso");
        onMarkAsRead(notificationId);
      } catch (e) {
        toastError(extractErrorMessage(e, "Não foi possível aprovar a solicitação."));
      }
    },
    [acceptInvitationMutation, success, toastError, onMarkAsRead],
  );

  const rejectEntryRequest = useCallback(
    async (notificationId: string, content: EventEntryRequestNotificationData) => {
      try {
        await rejectInvitationMutation.mutateAsync({
          eventId: content.eventId,
          invitationId: content.invitationId,
        });
        success(`A solicitação de ${content.requestedBy.name} foi removida`, "Solicitação recusada com sucesso");
        onMarkAsRead(notificationId);
      } catch (e) {
        toastError(extractErrorMessage(e, "Não foi possível recusar a solicitação."));
      }
    },
    [rejectInvitationMutation, success, toastError, onMarkAsRead],
  );

  return {
    approveEntryRequest,
    rejectEntryRequest,
    isApproving: acceptInvitationMutation.isPending,
    isRejecting: rejectInvitationMutation.isPending,
  };
}
