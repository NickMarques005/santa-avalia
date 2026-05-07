import { useCallback, useState } from "react";
import { AppUser } from "@/shared/types/user/user.types";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useMultiLoading } from "@/shared/hooks/loading/useMultiLoading";
import {
  UserExportFormat,
} from "@/features/export/hooks/useUsersExport";
import { useExportPanel } from "@/features/export/hooks/useExportPanel";

export interface UseBinUserManagementActionsParams {
  setBinUsers: React.Dispatch<React.SetStateAction<AppUser[]>>;
  filteredUsers: AppUser[];
  onRestore?: (user: AppUser) => void;
  onPermanentDelete?: (id: string) => void;
  onRestoreAll?: () => void;
  onEmptyBin?: () => void;
}

export const BIN_USER_LOADING_KEYS = {
  RESTORE: "restore",
  PERMANENT_DELETE: "permanent_delete",
  RESTORE_ALL: "restore_all",
  EMPTY_BIN: "empty_bin",
} as const;

const useBinUserManagementActions = ({
  setBinUsers,
  filteredUsers,
  onRestore,
  onPermanentDelete,
  onRestoreAll,
  onEmptyBin,
}: UseBinUserManagementActionsParams) => {
  const { setSpecificLoading, isSpecificLoading } = useMultiLoading();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [restoringId, setRestoringId] = useState<string | null>(null);

  // Painéis individuais
  const permanentDeletePanel = useOverlayPanelToggle<AppUser>();
  const restorePanel = useOverlayPanelToggle<AppUser>();

  // Painéis de ação em massa
  const restoreAllPanel = useOverlayPanelToggle();
  const emptyBinPanel = useOverlayPanelToggle();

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

  // Restaurar usuário individual
  const handleRestoreUser = useCallback(
    (user: AppUser) => {
      restorePanel.open(user);
    },
    [restorePanel],
  );

  const handleConfirmRestore = useCallback(async () => {
    const user = restorePanel.payload;
    if (!user) return;

    restorePanel.close();
    setRestoringId(user.id);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setBinUsers((prev) => prev.filter((u) => u.id !== user.id));
      onRestore?.(user);
    } catch (err) {
      console.error(err);
    } finally {
      setRestoringId(null);
    }
  }, [restorePanel, setBinUsers, onRestore]);

  // Excluir permanentemente usuário individual
  const handlePermanentDelete = useCallback(
    (user: AppUser) => {
      permanentDeletePanel.open(user);
    },
    [permanentDeletePanel],
  );

  const handleConfirmPermanentDelete = useCallback(async () => {
    const user = permanentDeletePanel.payload;
    if (!user) return;

    permanentDeletePanel.close();
    setDeletingId(user.id);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setBinUsers((prev) => prev.filter((u) => u.id !== user.id));
      onPermanentDelete?.(user.id);
    } catch (err) {
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  }, [permanentDeletePanel, setBinUsers, onPermanentDelete]);

  // Restaurar todos
  const handleRestoreAll = useCallback(() => {
    restoreAllPanel.open();
  }, [restoreAllPanel]);

  const handleConfirmRestoreAll = useCallback(async () => {
    restoreAllPanel.close();
    setSpecificLoading(BIN_USER_LOADING_KEYS.RESTORE_ALL, true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1400));
      setBinUsers([]);
      onRestoreAll?.();
    } catch (err) {
      console.error(err);
    } finally {
      setSpecificLoading(BIN_USER_LOADING_KEYS.RESTORE_ALL, false);
    }
  }, [restoreAllPanel, setBinUsers, onRestoreAll, setSpecificLoading]);

  // Esvaziar lixeira
  const handleEmptyBin = useCallback(() => {
    emptyBinPanel.open();
  }, [emptyBinPanel]);

  const handleConfirmEmptyBin = useCallback(async () => {
    emptyBinPanel.close();
    setSpecificLoading(BIN_USER_LOADING_KEYS.EMPTY_BIN, true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1400));
      setBinUsers([]);
      onEmptyBin?.();
    } catch (err) {
      console.error(err);
    } finally {
      setSpecificLoading(BIN_USER_LOADING_KEYS.EMPTY_BIN, false);
    }
  }, [emptyBinPanel, setBinUsers, onEmptyBin, setSpecificLoading]);

  return {
    // Painéis
    permanentDeletePanel,
    restorePanel,
    restoreAllPanel,
    emptyBinPanel,

    // Handlers individuais
    handleRestoreUser,
    handleConfirmRestore,
    handlePermanentDelete,
    handleConfirmPermanentDelete,

    // Exportação
    handleExport,
    isExporting,
    isExportPanelOpen,
    confirmExport,
    closeExportPanel,
    selectedTheme,
    setSelectedTheme,

    // Handlers em massa
    handleRestoreAll,
    handleConfirmRestoreAll,
    handleEmptyBin,
    handleConfirmEmptyBin,

    // Estados de loading/progresso
    deletingId,
    restoringId,
    isRestoreAllLoading: isSpecificLoading(BIN_USER_LOADING_KEYS.RESTORE_ALL),
    isEmptyBinLoading: isSpecificLoading(BIN_USER_LOADING_KEYS.EMPTY_BIN),
  } as const;
};

export default useBinUserManagementActions;
