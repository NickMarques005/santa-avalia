import { useCallback, useState } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import type { AppUser } from "@/features/user/types/user.types";

interface UseBinRestoreActionsParams {
  restoreUser: (id: string) => Promise<unknown>;
  restoreMany: (ids: string[]) => Promise<unknown>;
  restoreAll: () => Promise<unknown>;
  onRestored?: (userId: string) => void;
  onRestoredMany?: (ids: string[]) => void;
  onRestoredAll?: () => void;
}

export function useBinRestoreActions({
  restoreUser,
  restoreMany,
  restoreAll,
  onRestored,
  onRestoredMany,
  onRestoredAll,
}: UseBinRestoreActionsParams) {
  const restorePanel = useOverlayPanelToggle<AppUser>();
  const bulkRestorePanel = useOverlayPanelToggle();
  const restoreAllPanel = useOverlayPanelToggle();

  // restoringId — id da linha em restauração individual
  const [restoringId, setRestoringId] = useState<string | null>(null);
  // restoringIds — Set de ids em restauração em massa
  const [restoringIds, setRestoringIds] = useState<Set<string>>(new Set());
  const [isRestoringAll, setIsRestoringAll] = useState(false);

  // Individual
  const handleRestoreUser = useCallback(
    (user: AppUser) => restorePanel.open(user),
    [restorePanel],
  );

  const handleConfirmRestore = useCallback(async () => {
    const user = restorePanel.payload;
    if (!user) return;

    restorePanel.close();
    setRestoringId(user.id);
    try {
      await restoreUser(user.id);
      onRestored?.(user.id);
    } catch (err) {
      console.error("[handleConfirmRestore]", err);
    } finally {
      setRestoringId(null);
    }
  }, [restorePanel, restoreUser, onRestored]);

  // Bulk
  const handleOpenBulkRestore = useCallback(
    () => bulkRestorePanel.open(),
    [bulkRestorePanel],
  );

  const handleConfirmBulkRestore = useCallback(
    async (ids: string[]) => {
      if (ids.length === 0) return;

      bulkRestorePanel.close();
      setRestoringIds(new Set(ids));
      try {
        await restoreMany(ids);
        onRestoredMany?.(ids);
      } catch (err) {
        console.error("[handleConfirmBulkRestore]", err);
      } finally {
        setRestoringIds(new Set());
      }
    },
    [bulkRestorePanel, restoreMany, onRestoredMany],
  );

  // Restore all
  const handleOpenRestoreAll = useCallback(
    () => restoreAllPanel.open(),
    [restoreAllPanel],
  );
  const handleCloseRestoreAll = useCallback(
    () => restoreAllPanel.close(),
    [restoreAllPanel],
  );

  const handleConfirmRestoreAll = useCallback(async () => {
    restoreAllPanel.close();
    setIsRestoringAll(true);
    try {
      await restoreAll();
      onRestoredAll?.();
    } catch (err) {
      console.error("[handleConfirmRestoreAll]", err);
    } finally {
      setIsRestoringAll(false);
    }
  }, [restoreAllPanel, restoreAll, onRestoredAll]);

  return {
    // Individual
    restorePanel,
    restoringId,
    handleRestoreUser,
    handleConfirmRestore,
    // Bulk
    bulkRestorePanel,
    restoringIds,
    handleOpenBulkRestore,
    handleConfirmBulkRestore,
    // Restore all
    restoreAllPanel,
    isRestoringAll,
    handleOpenRestoreAll,
    handleCloseRestoreAll,
    handleConfirmRestoreAll,
  };
}
