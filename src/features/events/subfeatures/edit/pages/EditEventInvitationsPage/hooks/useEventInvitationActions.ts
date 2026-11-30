import { LuUserCheck, LuUserX, LuMailX } from "react-icons/lu";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useAcceptInvitation } from "@/features/events/services/useAcceptInvitation.api";
import { useRejectInvitation } from "@/features/events/services/useRejectInvitation.api";
import { useCancelInvitation } from "@/features/events/services/useCancelInvitation.api";
import { useResendInvitation } from "@/features/events/services/useResendInvitation.api";
import type { EventInvitation } from "@/features/events/types/eventInvitation.types";

export interface UseEventInvitationActionsParams {
  eventId: string | null;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

// Ações por linha da página de Convites Pendentes — entry_request (aceitar/
// recusar, quem solicitou) e entry_invite (cancelar/reenviar, quem foi
// convidado). Aceitar/recusar entry_request aqui é o único jeito de
// resolver esse tipo (organizador não recebe notificação com ação — só
// entry_invite tem isso, do lado do convidado).
export function useEventInvitationActions({ eventId }: UseEventInvitationActionsParams) {
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const acceptMutation = useAcceptInvitation();
  const rejectMutation = useRejectInvitation();
  const cancelMutation = useCancelInvitation();
  const resendMutation = useResendInvitation();

  const requesterOrTargetName = (invitation: EventInvitation) =>
    (invitation.type === "entry_request" ? invitation.requester : invitation.target)?.name ??
    "este usuário";

  const handleAccept = (invitation: EventInvitation) => {
    if (!eventId) return;
    const name = requesterOrTargetName(invitation);
    confirmAndRun(
      async () => {
        try {
          await acceptMutation.mutateAsync({ eventId, invitationId: invitation.id });
          success(`${name} agora é membro do evento`, "Solicitação aceita com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível aceitar a solicitação."));
        }
      },
      {
        title: "Aceitar solicitação",
        description: `${name} vai entrar no evento como membro.`,
        confirmText: "Aceitar",
        cancelText: "Cancelar",
        icon: LuUserCheck,
      },
    );
  };

  const handleReject = (invitation: EventInvitation) => {
    if (!eventId) return;
    const name = requesterOrTargetName(invitation);
    confirmAndRun(
      async () => {
        try {
          await rejectMutation.mutateAsync({ eventId, invitationId: invitation.id });
          success(`A solicitação de ${name} foi removida`, "Solicitação recusada com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível recusar a solicitação."));
        }
      },
      {
        title: "Recusar solicitação",
        description: `A solicitação de ${name} será removida.`,
        confirmText: "Recusar",
        cancelText: "Cancelar",
        danger: true,
        icon: LuUserX,
      },
    );
  };

  const handleCancel = (invitation: EventInvitation) => {
    if (!eventId) return;
    const name = requesterOrTargetName(invitation);
    confirmAndRun(
      async () => {
        try {
          await cancelMutation.mutateAsync({ eventId, invitationId: invitation.id });
          success(`O convite enviado para ${name} foi removido`, "Convite cancelado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível cancelar o convite."));
        }
      },
      {
        title: "Cancelar convite",
        description: `O convite enviado para ${name} será removido.`,
        confirmText: "Cancelar convite",
        cancelText: "Voltar",
        danger: true,
        icon: LuMailX,
      },
    );
  };

  const handleResend = async (invitation: EventInvitation) => {
    if (!eventId) return;
    try {
      await resendMutation.mutateAsync({ eventId, invitationId: invitation.id });
      success("Um novo e-mail de convite foi enviado", "Convite reenviado com sucesso");
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível reenviar o convite."));
    }
  };

  return {
    handleAccept,
    handleReject,
    handleCancel,
    handleResend,
    confirmationProps,
    isMutating:
      acceptMutation.isPending ||
      rejectMutation.isPending ||
      cancelMutation.isPending ||
      resendMutation.isPending,
  };
}

export default useEventInvitationActions;
