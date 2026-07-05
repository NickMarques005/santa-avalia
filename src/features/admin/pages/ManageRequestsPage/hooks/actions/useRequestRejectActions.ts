import { useCallback } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useRequestRejectForm } from "../../../../hooks/useRequestRejectForm";
import type { RequestData } from "@/shared/types/features/request/request.types";

interface UseRequestRejectActionsParams {
  rejectRequest: (id: string, reason: string) => Promise<unknown>;
  isRejecting: boolean;
  onRejected?: (id: string, reason: string) => void;
}

export function useRequestRejectActions({
  rejectRequest,
  isRejecting,
  onRejected,
}: UseRequestRejectActionsParams) {
  const rejectPanel = useOverlayPanelToggle<RequestData>();

  const handleOpenReject = useCallback(
    (request: RequestData) => rejectPanel.open(request),
    [rejectPanel],
  );

  const rejectForm = useRequestRejectForm({
    onConfirm: async (reason: string) => {
      const request = rejectPanel.payload;
      if (!request) return;
      // Re-lança para que useRequestRejectForm mantenha o formulário aberto em caso de erro
      await rejectRequest(request.id, reason);
      rejectPanel.close();
      onRejected?.(request.id, reason);
    },
    onCancel: rejectPanel.close,
  });

  return {
    rejectPanel,
    handleOpenReject,
    rejectForm,
    isRejecting,
  };
}
