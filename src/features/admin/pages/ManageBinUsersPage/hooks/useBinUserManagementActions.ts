import { useCallback } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useExportPanel } from "@/features/export/hooks/useExportPanel";
import { useBinRestoreActions } from "./actions/useBinRestoreActions";
import { useBinDeleteActions } from "./actions/useBinDeleteActions";
import type { AppUser } from "@/features/user/types/user.types";
import type { UserExportFormat } from "@/features/export/hooks/useUsersExport";

export interface UseBinUserManagementActionsParams {
  filteredUsers: AppUser[];
  restoreUser: (id: string) => Promise<unknown>;
  restoreMany: (ids: string[]) => Promise<unknown>;
  restoreAll: () => Promise<unknown>;
  permanentDelete: (id: string) => Promise<unknown>;
  permanentDeleteMany: (ids: string[]) => Promise<unknown>;
  emptyBin: () => Promise<unknown>;
  onRestored?: (userId: string) => void;
  onRestoredMany?: (ids: string[]) => void;
  onRestoredAll?: () => void;
  onDeleted?: (userId: string) => void;
  onDeletedMany?: (ids: string[]) => void;
  onEmptied?: () => void;
}

export function useBinUserManagementActions({
  filteredUsers,
  restoreUser,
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
}: UseBinUserManagementActionsParams) {
  const restore = useBinRestoreActions({
    restoreUser,
    restoreMany,
    restoreAll,
    onRestored,
    onRestoredMany,
    onRestoredAll,
  });

  const remove = useBinDeleteActions({
    permanentDelete,
    permanentDeleteMany,
    emptyBin,
    onDeleted,
    onDeletedMany,
    onEmptied,
  });

  // Mobile details panel
  const mobileDetailsPanel = useOverlayPanelToggle<AppUser>();
  const handleRowClick = useCallback(
    (user: AppUser) => mobileDetailsPanel.open(user),
    [mobileDetailsPanel],
  );

  // Exportação
  const {
    isPanelOpen: isExportPanelOpen,
    isExporting,
    openExportPanel,
    confirmExport,
    closePanel: closeExportPanel,
    selectedTheme,
    setSelectedTheme,
  } = useExportPanel({
    onError: (err) => console.error("Erro ao exportar:", err),
  });

  const handleExport = useCallback(
    (format: UserExportFormat = "xlsx") => {
      openExportPanel("binUsers", filteredUsers, format);
    },
    [openExportPanel, filteredUsers],
  );

  return {
    // Restore individual
    restorePanel: restore.restorePanel,
    restoringId: restore.restoringId,
    handleRestoreUser: restore.handleRestoreUser,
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
    handlePermanentDelete: remove.handlePermanentDelete,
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

    // Mobile
    mobileDetailsPanel,
    handleRowClick,

    // Export
    handleExport,
    isExporting,
    isExportPanelOpen,
    confirmExport,
    closeExportPanel,
    selectedTheme,
    setSelectedTheme,
  } as const;
}

export default useBinUserManagementActions;
