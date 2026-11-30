import { useCallback } from "react";
import { useAcceptInvitation } from "@/features/events/services/useAcceptInvitation.api";
import { useRejectInvitation } from "@/features/events/services/useRejectInvitation.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { EventInvitationNotificationData } from "@/features/notifications/types/notification.types";
import { useKickoffPopupStore } from "@/app/stores/kickoff-popup/kickoffPopup.store";
import { silenceEventProgressToasts } from "@/features/events/helpers/eventProgressToast.helper";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

interface UseEventInvitationNotificationActionsParams {
  onMarkAsRead: (id: string) => void;
}

// Trata aceitar/recusar convite de evento a partir de uma notificação do
// tipo "event_invitation".
export function useEventInvitationNotificationActions({
  onMarkAsRead,
}: UseEventInvitationNotificationActionsParams) {
  const { success, error: toastError } = useRequestToast();
  const acceptInvitationMutation = useAcceptInvitation();
  const rejectInvitationMutation = useRejectInvitation();
  const showKickoff = useKickoffPopupStore((s) => s.show);

  const acceptInvitation = useCallback(
    async (notificationId: string, content: EventInvitationNotificationData) => {
      try {
        // Antes do request: os marcos da entrada podem chegar antes da resposta (o resumo vai no popup).
        silenceEventProgressToasts(content.eventId);
        await acceptInvitationMutation.mutateAsync({
          eventId: content.eventId,
          invitationId: content.invitationId,
        });
        // Aceite fica na tela atual (sino/notificações): o botão do popup é que leva ao evento.
        showKickoff({ kind: "event", mode: "joined", id: content.eventId, name: content.eventName, openOnStart: true });
        onMarkAsRead(notificationId);
      } catch (e) {
        toastError(extractErrorMessage(e, "Não foi possível aceitar o convite."));
      }
    },
    [acceptInvitationMutation, showKickoff, toastError, onMarkAsRead],
  );

  const rejectInvitation = useCallback(
    async (notificationId: string, content: EventInvitationNotificationData) => {
      try {
        await rejectInvitationMutation.mutateAsync({
          eventId: content.eventId,
          invitationId: content.invitationId,
        });
        success(`Convite para "${content.eventName}" recusado.`, "Convite recusado com sucesso");
        onMarkAsRead(notificationId);
      } catch (e) {
        toastError(extractErrorMessage(e, "Não foi possível recusar o convite."));
      }
    },
    [rejectInvitationMutation, success, toastError, onMarkAsRead],
  );

  return {
    acceptInvitation,
    rejectInvitation,
    isAccepting: acceptInvitationMutation.isPending,
    isRejecting: rejectInvitationMutation.isPending,
  };
}
