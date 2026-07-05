import { useCallback } from "react";
import { useMultiLoading } from "@/shared/hooks/loading/useMultiLoading";

export const REQUEST_LOADING_KEYS = {
  APPROVE: "approve",
  REJECT: "reject",
} as const;

interface UseRequestActionsOptions {
  onApproved?: (id: string) => void;
  onRejected?: (id: string, reason: string) => void;
}

export const useRequestActions = ({
  onApproved,
  onRejected,
}: UseRequestActionsOptions = {}) => {
  const { setSpecificLoading, isSpecificLoading } = useMultiLoading();

  const handleApprove = useCallback(
    async (id: string) => {
      try {
        setSpecificLoading(REQUEST_LOADING_KEYS.APPROVE, true);

        // TODO: await approveRequestService(id)
        await new Promise((resolve) => setTimeout(resolve, 1200));

        onApproved?.(id);
      } catch (err) {
        console.error("[useRequestActions] Erro ao aprovar convite:", err);
        // TODO: disparar toast de erro quando o sistema de notificações estiver integrado
      } finally {
        setSpecificLoading(REQUEST_LOADING_KEYS.APPROVE, false);
      }
    },
    [setSpecificLoading, onApproved],
  );

  const handleReject = useCallback(
    async (id: string, reason: string) => {
      try {
        setSpecificLoading(REQUEST_LOADING_KEYS.REJECT, true);

        // TODO: await rejectRequestService(id, reason)
        await new Promise((resolve) => setTimeout(resolve, 1200));

        onRejected?.(id, reason);
      } catch (err) {
        console.error("[useRequestActions] Erro ao rejeitar convite:", err);
        // TODO: disparar toast de erro
        // Re-lança para que o useRequestRejectForm mantenha o formulário aberto
        throw err;
      } finally {
        setSpecificLoading(REQUEST_LOADING_KEYS.REJECT, false);
      }
    },
    [setSpecificLoading, onRejected],
  );

  return {
    handleApprove,
    handleReject,
    isApproving: isSpecificLoading(REQUEST_LOADING_KEYS.APPROVE),
    isRejecting: isSpecificLoading(REQUEST_LOADING_KEYS.REJECT),
  } as const;
};
