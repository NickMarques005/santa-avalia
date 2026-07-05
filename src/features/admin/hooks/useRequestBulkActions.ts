import { useCallback, useMemo, useState } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import type { RequestData } from "@/shared/types/features/request/request.types";

interface UseRequestBulkActionsParams {
  requests: RequestData[];
  selectedIds: Set<string>;
  approveRequest: (id: string) => Promise<unknown>;
  deleteRequest: (id: string) => Promise<unknown>;
  clearSelection: () => void;
  onApproveSuccess?: () => void;
  onDeleteSuccess?: () => void;
}

export function useRequestBulkActions({
  requests,
  selectedIds,
  approveRequest,
  deleteRequest,
  clearSelection,
  onApproveSuccess,
  onDeleteSuccess,
}: UseRequestBulkActionsParams) {
  const [isBulkApproving, setIsBulkApproving] = useState(false);
  const [isBulkDeleting, setIsBulkDeleting] = useState(false);

  const bulkApprovePanel = useOverlayPanelToggle();
  const bulkDeletePanel = useOverlayPanelToggle();

  // IDs aprovávies: pending + não expirado (do lote atual de páginas)
  const approvableIds = useMemo(() => {
    const now = new Date();
    return requests
      .filter(
        (r) =>
          selectedIds.has(r.id) &&
          r.status === "pending" &&
          !r.isExpired &&
          !(r.expiresAt && new Date(r.expiresAt) < now),
      )
      .map((r) => r.id);
  }, [requests, selectedIds]);

  const selectedCount = selectedIds.size;
  const approvableCount = approvableIds.length;

  const handleConfirmBulkApprove = useCallback(async () => {
    setIsBulkApproving(true);
    try {
      for (const id of approvableIds) {
        await approveRequest(id);
      }
      clearSelection();
      bulkApprovePanel.close();
      onApproveSuccess?.();
    } catch (err) {
      console.error("[useRequestBulkActions] bulk approve error:", err);
    } finally {
      setIsBulkApproving(false);
    }
  }, [
    approvableIds,
    approveRequest,
    clearSelection,
    bulkApprovePanel,
    onApproveSuccess,
  ]);

  const handleConfirmBulkDelete = useCallback(async () => {
    setIsBulkDeleting(true);
    const ids = Array.from(selectedIds);
    try {
      for (const id of ids) {
        await deleteRequest(id);
      }
      clearSelection();
      bulkDeletePanel.close();
      onDeleteSuccess?.();
    } catch (err) {
      console.error("[useRequestBulkActions] bulk delete error:", err);
    } finally {
      setIsBulkDeleting(false);
    }
  }, [
    selectedIds,
    deleteRequest,
    clearSelection,
    bulkDeletePanel,
    onDeleteSuccess,
  ]);

  return {
    bulkApprovePanel,
    bulkDeletePanel,
    approvableCount,
    selectedCount,
    isBulkApproving,
    isBulkDeleting,
    handleConfirmBulkApprove,
    handleConfirmBulkDelete,
  };
}
