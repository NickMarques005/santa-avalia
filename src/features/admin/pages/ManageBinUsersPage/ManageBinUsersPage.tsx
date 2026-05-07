import React, { useMemo } from "react";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import styles from "./ManageBinUsersPage.module.scss";
import useBinUserBehavior from "./hooks/useBinUserBehavior";
import useBinUserManagementActions from "./hooks/useBinUserManagementActions";
import {
  getBinUsersColumns,
  getBinUsersColumnVisibility,
} from "./components/BinUsersTableColumns/BinUsersTableColumns";
import BinUsersHeader from "./components/BinUsersHeader/BinUsersHeader";
import BinUsersControls from "./components/BinUsersControls/BinUsersControls";
import BinUsersTable from "./components/BinUsersTable";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { LuTrash2, LuRotateCcw } from "react-icons/lu";
import { textHighlight } from "@/shared/utils/string/textHighlight";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { AppUser } from "@/shared/types/user/user.types";
import ChooseExportThemeFloatingPanel from "@/features/export/components/ChooseExportThemeFloatingPanel";

const ManageBinUsersPage: React.FC = () => {
  const { isTabletDown, isMobileLargeDown } = useResponsive();

  const {
    setBinUsers,
    filteredUsers,
    deletedCount,
    searchQuery,
    setSearchQuery,
    isLoading,
    handleUserClick,
  } = useBinUserBehavior();

  const {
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

    // Handlers em massa
    handleRestoreAll,
    handleConfirmRestoreAll,
    handleEmptyBin,
    handleConfirmEmptyBin,

    // Exportação
    handleExport,
    isExporting,
    isExportPanelOpen,
    confirmExport,
    closeExportPanel,
    selectedTheme,

    // Loading/estado por linha
    deletingId,
    restoringId,
    isRestoreAllLoading,
    isEmptyBinLoading,
  } = useBinUserManagementActions({
    setBinUsers,
    filteredUsers,
    onRestore: (user: AppUser) => console.log("restaurado:", user),
    onPermanentDelete: (id) => console.log("excluído permanentemente:", id),
    onRestoreAll: () => console.log("todos restaurados"),
    onEmptyBin: () => console.log("lixeira esvaziada"),
  });

  const columnVisibilityModel = useMemo(
    () => getBinUsersColumnVisibility({ isTabletDown, isMobileLargeDown }),
    [isTabletDown, isMobileLargeDown],
  );

  const columns = useMemo(
    () =>
      getBinUsersColumns({
        onRestore: handleRestoreUser,
        onPermanentDelete: handlePermanentDelete,
        deletingId,
        restoringId,
        isTabletDown,
      }),
    [
      handleRestoreUser,
      handlePermanentDelete,
      deletingId,
      restoringId,
      isTabletDown,
    ],
  );

  const deleteTargetName = permanentDeletePanel.payload?.name ?? "este usuário";
  const restoreTargetName = restorePanel.payload?.name ?? "este usuário";

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <div className={styles.binContainer}>
          <BinUsersHeader
            title="Lixeira de Usuários"
            subtitle="Usuários deletados que podem ser restaurados ou removidos permanentemente"
            deletedUsers={deletedCount}
          />

          <div className={styles.contentBox}>
            <BinUsersControls
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onRestoreAll={deletedCount > 0 ? handleRestoreAll : undefined}
              onEmptyBin={deletedCount > 0 ? handleEmptyBin : undefined}
              isRestoreAllLoading={isRestoreAllLoading}
              isEmptyBinLoading={isEmptyBinLoading}
              onExport={() => handleExport("xlsx")}
              isExporting={isExporting}
            />

            <BinUsersTable
              columns={columns}
              columnVisibilityModel={columnVisibilityModel}
              users={filteredUsers}
              isLoading={isLoading}
              onRowClick={isTabletDown ? handleUserClick : undefined}
              height="100%"
              maxHeight="100%"
              isFilterActive={searchQuery.length > 0}
              deletingId={deletingId}
              restoringId={restoringId}
              isTabletDown={isTabletDown}
            />
          </div>
        </div>
      </div>

      {/* Confirmar restaurar individual */}
      <ConfirmationFloatingPanel
        isOpen={restorePanel.isOpen}
        onClose={restorePanel.close}
        onConfirm={handleConfirmRestore}
        title="Restaurar usuário"
        description={textHighlight(
          `Restaurar "${restoreTargetName}"? O usuário voltará à lista de usuários ativos.`,
          [restoreTargetName],
        )}
        confirmText="Restaurar"
        cancelText="Cancelar"
        icon={LuRotateCcw}
        iconSize={32}
      />

      {/* Confirmar excluir permanentemente individual */}
      <ConfirmationFloatingPanel
        isOpen={permanentDeletePanel.isOpen}
        onClose={permanentDeletePanel.close}
        onConfirm={handleConfirmPermanentDelete}
        title="Excluir permanentemente"
        description={textHighlight(
          `Excluir permanentemente "${deleteTargetName}"? Esta ação não pode ser desfeita.`,
          [deleteTargetName],
        )}
        confirmText="Excluir permanentemente"
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
      />

      {/* Confirmar restaurar todos */}
      <ConfirmationFloatingPanel
        isOpen={restoreAllPanel.isOpen}
        onClose={restoreAllPanel.close}
        onConfirm={handleConfirmRestoreAll}
        title="Restaurar todos os usuários"
        description={textHighlight(
          `Restaurar todos os ${deletedCount} usuário${deletedCount !== 1 ? "s" : ""} da lixeira? Eles voltarão para a lista de usuários.`,
          [`todos os ${deletedCount}`],
        )}
        confirmText="Restaurar todos"
        cancelText="Cancelar"
        icon={LuRotateCcw}
        iconSize={32}
      />

      {/* Confirmar esvaziar lixeira */}
      <ConfirmationFloatingPanel
        isOpen={emptyBinPanel.isOpen}
        onClose={emptyBinPanel.close}
        onConfirm={handleConfirmEmptyBin}
        title="Esvaziar lixeira"
        description={textHighlight(
          `Excluir permanentemente todos os ${deletedCount} usuário${deletedCount !== 1 ? "s" : ""} da lixeira? Esta ação não pode ser desfeita.`,
          [`todos os ${deletedCount}`],
        )}
        confirmText="Esvaziar lixeira"
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
      />

      <ChooseExportThemeFloatingPanel
        isOpen={isExportPanelOpen}
        onClose={closeExportPanel}
        onConfirm={confirmExport}
        isExporting={isExporting}
        initialTheme={selectedTheme}
      />
    </section>
  );
};

export default ManageBinUsersPage;
