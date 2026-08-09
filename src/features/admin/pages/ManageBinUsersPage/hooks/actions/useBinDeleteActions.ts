import { useCallback, useState } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import type { AppUser } from "@/features/user/types/user.types";

interface UseBinDeleteActionsParams {
  permanentDelete: (id: string) => Promise<unknown>;
  permanentDeleteMany: (ids: string[]) => Promise<unknown>;
  emptyBin: () => Promise<unknown>;
  onDeleted?: (userId: string) => void;
  onDeletedMany?: (ids: string[]) => void;
  onEmptied?: () => void;
}

export function useBinDeleteActions({
  permanentDelete,
  permanentDeleteMany,
  emptyBin,
  onDeleted,
  onDeletedMany,
  onEmptied,
}: UseBinDeleteActionsParams) {
  const permanentDeletePanel = useOverlayPanelToggle<AppUser>();
  const bulkPermanentDeletePanel = useOverlayPanelToggle();
  const emptyBinPanel = useOverlayPanelToggle();

  // deletingId — id da linha em exclusão individual
  const [deletingId, setDeletingId] = useState<string | null>(null);
  // deletingIds — Set de ids em exclusão em massa
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());
  const [isEmptyingBin, setIsEmptyingBin] = useState(false);

  // Individual
  const handlePermanentDelete = useCallback(
    (user: AppUser) => permanentDeletePanel.open(user),
    [permanentDeletePanel],
  );

  const handleConfirmPermanentDelete = useCallback(async () => {
    const user = permanentDeletePanel.payload;
    if (!user) return;

    permanentDeletePanel.close();
    setDeletingId(user.id);
    try {
      await permanentDelete(user.id);
      onDeleted?.(user.id);
    } catch (err) {
      console.error("[handleConfirmPermanentDelete]", err);
    } finally {
      setDeletingId(null);
    }
  }, [permanentDeletePanel, permanentDelete, onDeleted]);

  // Bulk
  const handleOpenBulkPermanentDelete = useCallback(
    () => bulkPermanentDeletePanel.open(),
    [bulkPermanentDeletePanel],
  );

  const handleConfirmBulkPermanentDelete = useCallback(
    async (ids: string[]) => {
      if (ids.length === 0) return;

      bulkPermanentDeletePanel.close();
      setDeletingIds(new Set(ids));
      try {
        await permanentDeleteMany(ids);
        onDeletedMany?.(ids);
      } catch (err) {
        console.error("[handleConfirmBulkPermanentDelete]", err);
      } finally {
        setDeletingIds(new Set());
      }
    },
    [bulkPermanentDeletePanel, permanentDeleteMany, onDeletedMany],
  );

  // Empty bin
  const handleOpenEmptyBin = useCallback(
    () => emptyBinPanel.open(),
    [emptyBinPanel],
  );
  const handleCloseEmptyBin = useCallback(
    () => emptyBinPanel.close(),
    [emptyBinPanel],
  );

  const handleConfirmEmptyBin = useCallback(async () => {
    emptyBinPanel.close();
    setIsEmptyingBin(true);
    try {
      await emptyBin();
      onEmptied?.();
    } catch (err) {
      console.error("[handleConfirmEmptyBin]", err);
    } finally {
      setIsEmptyingBin(false);
    }
  }, [emptyBinPanel, emptyBin, onEmptied]);

  return {
    // Individual
    permanentDeletePanel,
    deletingId,
    handlePermanentDelete,
    handleConfirmPermanentDelete,
    // Bulk
    bulkPermanentDeletePanel,
    deletingIds,
    handleOpenBulkPermanentDelete,
    handleConfirmBulkPermanentDelete,
    // Empty bin
    emptyBinPanel,
    isEmptyingBin,
    handleOpenEmptyBin,
    handleCloseEmptyBin,
    handleConfirmEmptyBin,
  };
}
