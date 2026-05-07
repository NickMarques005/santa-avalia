import { useCallback } from "react";
import { useMultiLoading } from "@/shared/hooks/loading/useMultiLoading";

export const INVITATION_LOADING_KEYS = {
  APPROVE: "approve",
  REJECT: "reject",
} as const;

interface UseInvitationActionsOptions {
  onApproved?: (id: string) => void;
  onRejected?: (id: string, reason: string) => void;
}

export const useInvitationActions = ({
  onApproved,
  onRejected,
}: UseInvitationActionsOptions = {}) => {
  const { setSpecificLoading, isSpecificLoading } = useMultiLoading();

  const handleApprove = useCallback(
    async (id: string) => {
      try {
        setSpecificLoading(INVITATION_LOADING_KEYS.APPROVE, true);

        // TODO: await approveInvitationService(id)
        await new Promise((resolve) => setTimeout(resolve, 1200));

        onApproved?.(id);
      } catch (err) {
        console.error("[useInvitationActions] Erro ao aprovar convite:", err);
        // TODO: disparar toast de erro quando o sistema de notificações estiver integrado
      } finally {
        setSpecificLoading(INVITATION_LOADING_KEYS.APPROVE, false);
      }
    },
    [setSpecificLoading, onApproved],
  );

  const handleReject = useCallback(
    async (id: string, reason: string) => {
      try {
        setSpecificLoading(INVITATION_LOADING_KEYS.REJECT, true);

        // TODO: await rejectInvitationService(id, reason)
        await new Promise((resolve) => setTimeout(resolve, 1200));

        onRejected?.(id, reason);
      } catch (err) {
        console.error("[useInvitationActions] Erro ao rejeitar convite:", err);
        // TODO: disparar toast de erro
        // Re-lança para que o useInvitationRejectForm mantenha o formulário aberto
        throw err;
      } finally {
        setSpecificLoading(INVITATION_LOADING_KEYS.REJECT, false);
      }
    },
    [setSpecificLoading, onRejected],
  );

  return {
    handleApprove,
    handleReject,
    isApproving: isSpecificLoading(INVITATION_LOADING_KEYS.APPROVE),
    isRejecting: isSpecificLoading(INVITATION_LOADING_KEYS.REJECT),
  } as const;
};
