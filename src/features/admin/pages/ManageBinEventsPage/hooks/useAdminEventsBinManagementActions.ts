import { useCallback } from "react";
import { useEventRestoreActions } from "./actions/useEventRestoreActions";
import { useEventPermanentDeleteActions } from "./actions/useEventPermanentDeleteActions";
import type {
  AdminEventCardActionContext,
  AdminEventMenuAction,
} from "@/features/admin/components/_cards/adminEventCard.types";
import type { AdminEventItem } from "@/features/events/types/event.item.types";

export interface UseAdminEventsBinManagementActionsParams {
  restoreEvent: (id: string) => Promise<unknown>;
  restoreMany: (ids: string[]) => Promise<unknown>;
  restoreAll: () => Promise<unknown>;
  permanentDelete: (id: string) => Promise<unknown>;
  permanentDeleteMany: (ids: string[]) => Promise<unknown>;
  emptyBin: () => Promise<unknown>;
  onRestored?: (eventId: string) => void;
  onRestoredMany?: (ids: string[]) => void;
  onRestoredAll?: () => void;
  onDeleted?: (eventId: string) => void;
  onDeletedMany?: (ids: string[]) => void;
  onEmptied?: () => void;
}

export function useAdminEventsBinManagementActions({
  restoreEvent,
  restoreMany,
  restoreAll,
  permanentDelete,
  permanentDeleteMany,
  emptyBin,
  onRestored,
  onRestoredMany,
  onRestoredAll,
  onDeleted,
  onDeletedMany,
  onEmptied,
}: UseAdminEventsBinManagementActionsParams) {
  const restore = useEventRestoreActions({
    restoreEvent,
    restoreMany,
    restoreAll,
    onRestored,
    onRestoredMany,
    onRestoredAll,
  });

  const remove = useEventPermanentDeleteActions({
    permanentDelete,
    permanentDeleteMany,
    emptyBin,
    onDeleted,
    onDeletedMany,
    onEmptied,
  });

  // Dispatch das ações do dropdown/card no modo "bin" (restore/permanent_delete)
  const handleCardAction = useCallback(
    (action: AdminEventMenuAction, { event }: AdminEventCardActionContext) => {
      const adminEvent = event as AdminEventItem;
      switch (action) {
        case "restore":
          restore.handleRestoreEvent(adminEvent);
          break;
        case "permanent_delete":
          remove.handlePermanentDelete(adminEvent);
          break;
        default:
          break;
      }
    },
    [restore, remove],
  );

  return {
    handleCardAction,

    // Restore individual
    restorePanel: restore.restorePanel,
    restoringId: restore.restoringId,
    handleConfirmRestore: restore.handleConfirmRestore,

    // Restore bulk
    bulkRestorePanel: restore.bulkRestorePanel,
    restoringIds: restore.restoringIds,
    handleOpenBulkRestore: restore.handleOpenBulkRestore,
    handleConfirmBulkRestore: restore.handleConfirmBulkRestore,

    // Restore all
    restoreAllPanel: restore.restoreAllPanel,
    isRestoringAll: restore.isRestoringAll,
    handleOpenRestoreAll: restore.handleOpenRestoreAll,
    handleConfirmRestoreAll: restore.handleConfirmRestoreAll,

    // Permanent delete individual
    permanentDeletePanel: remove.permanentDeletePanel,
    deletingId: remove.deletingId,
    handleConfirmPermanentDelete: remove.handleConfirmPermanentDelete,

    // Permanent delete bulk
    bulkPermanentDeletePanel: remove.bulkPermanentDeletePanel,
    deletingIds: remove.deletingIds,
    handleOpenBulkPermanentDelete: remove.handleOpenBulkPermanentDelete,
    handleConfirmBulkPermanentDelete: remove.handleConfirmBulkPermanentDelete,

    // Empty bin
    emptyBinPanel: remove.emptyBinPanel,
    isEmptyingBin: remove.isEmptyingBin,
    handleOpenEmptyBin: remove.handleOpenEmptyBin,
    handleConfirmEmptyBin: remove.handleConfirmEmptyBin,
  } as const;
}

export default useAdminEventsBinManagementActions;
