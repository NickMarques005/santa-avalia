import { useCallback, useState } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import type { RequestData } from "@/shared/types/features/request/request.types";

interface UseRequestApproveActionsParams {
  approveRequest: (id: string) => Promise<unknown>;
  approveManyRequests: (ids: string[]) => Promise<unknown>;
  isApproving: boolean;
  isApprovingMany: boolean;
  onApproved?: (id: string) => void;
  onApprovedMany?: (ids: string[]) => void;
}

export function useRequestApproveActions({
  approveRequest,
  approveManyRequests,
  isApproving,
  isApprovingMany,
  onApproved,
  onApprovedMany,
}: UseRequestApproveActionsParams) {
  const approvePanel = useOverlayPanelToggle<RequestData>();
  const batchApprovePanel = useOverlayPanelToggle();

  // approvingIds — Set de ids em aprovação em massa
  const [approvingIds, setApprovingIds] = useState<Set<string>>(new Set());

  // Aprovação individual
  const handleOpenApprove = useCallback(
    (request: RequestData) => approvePanel.open(request),
    [approvePanel],
  );

  const handleConfirmApprove = useCallback(async () => {
    const request = approvePanel.payload;
    if (!request) return;
    try {
      await approveRequest(request.id);
      approvePanel.close();
      onApproved?.(request.id);
    } catch (err) {
      console.error("[useRequestApproveActions]", err);
    }
  }, [approvePanel, approveRequest, onApproved]);

  // Aprovação em massa
  const handleOpenBatchApprove = useCallback(() => {
    batchApprovePanel.open();
  }, [batchApprovePanel]);

  const handleConfirmBatchApprove = useCallback(
    async (ids: string[]) => {
      if (ids.length === 0) return;

      batchApprovePanel.close();
      setApprovingIds(new Set(ids));
      try {
        await approveManyRequests(ids);
        onApprovedMany?.(ids);
      } catch (err) {
        console.error("[handleConfirmBatchApprove]", err);
      } finally {
        setApprovingIds(new Set());
      }
    },
    [batchApprovePanel, approveManyRequests, onApprovedMany],
  );

  return {
    // Individual
    approvePanel,
    handleOpenApprove,
    handleConfirmApprove,
    isApproving,
    // batch
    batchApprovePanel,
    approvingIds,
    handleOpenBatchApprove,
    handleConfirmBatchApprove,
    isApprovingMany,
  };
}
