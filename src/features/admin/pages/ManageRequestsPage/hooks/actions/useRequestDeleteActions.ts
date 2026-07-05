import { useCallback, useState } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import type { RequestData } from "@/shared/types/features/request/request.types";

interface UseRequestDeleteActionsParams {
  deleteRequest: (id: string) => Promise<unknown>;
  deleteManyRequests: (ids: string[]) => Promise<unknown>;
  isDeleting: boolean;
  isDeletingMany: boolean;
  onDeleted?: (id: string) => void;
  onDeletedMany?: (ids: string[]) => void;
}

export function useRequestDeleteActions({
  deleteRequest,
  deleteManyRequests,
  isDeleting,
  isDeletingMany,
  onDeleted,
  onDeletedMany,
}: UseRequestDeleteActionsParams) {
  const deletePanel = useOverlayPanelToggle<RequestData>();
  const batchDeletePanel = useOverlayPanelToggle();

  // deletingId — id da linha em remoção individual
  const [deletingId, setDeletingId] = useState<string | null>(null);
  // deletingIds — Set de ids em remoção em massa
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());

  // Remoção individual
  const handleOpenDelete = useCallback(
    (request: RequestData) => deletePanel.open(request),
    [deletePanel],
  );

  const handleConfirmDelete = useCallback(async () => {
    const request = deletePanel.payload;
    if (!request) return;
    deletePanel.close();
    setDeletingId(request.id);
    try {
      await deleteRequest(request.id);
      onDeleted?.(request.id);
    } catch (err) {
      console.error("[useRequestDeleteActions]", err);
    } finally {
      setDeletingId(null);
    }
  }, [deletePanel, deleteRequest, onDeleted]);

  // Remoção em massa
  const handleOpenBatchDelete = useCallback(() => {
    batchDeletePanel.open();
  }, [batchDeletePanel]);

  const handleConfirmBatchDelete = useCallback(
    async (ids: string[]) => {
      if (ids.length === 0) return;

      batchDeletePanel.close();
      setDeletingIds(new Set(ids));
      try {
        await deleteManyRequests(ids);
        onDeletedMany?.(ids);
      } catch (err) {
        console.error("[handleConfirmBatchDelete]", err);
      } finally {
        setDeletingIds(new Set());
      }
    },
    [batchDeletePanel, deleteManyRequests, onDeletedMany],
  );

  return {
    // Individual
    deletePanel,
    deletingId,
    handleOpenDelete,
    handleConfirmDelete,
    isDeleting,
    // batch
    batchDeletePanel,
    deletingIds,
    handleOpenBatchDelete,
    handleConfirmBatchDelete,
    isDeletingMany,
  };
}
