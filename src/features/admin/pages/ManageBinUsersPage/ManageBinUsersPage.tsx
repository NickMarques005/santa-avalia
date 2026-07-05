import React, { useMemo } from "react";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import styles from "./ManageBinUsersPage.module.scss";
import useBinUserBehavior from "./hooks/useBinUserBehavior";
import useBinUserManagementActions from "./hooks/useBinUserManagementActions";
import { useBinUserSelection } from "./hooks/useBinUserSelection";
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
import ChooseExportThemeFloatingPanel from "@/features/export/components/ChooseExportThemeFloatingPanel";

const ManageBinUsersPage: React.FC = () => {
  const { isTabletDown, isMobileLargeDown } = useResponsive();

  // Dados e serviços
  const {
    filteredUsers,
    totalUsers,
    searchQuery,
    setSearchQuery,
    isListLoading,
    isListFetching,
    paginationModel,
    handlePaginationModelChange,
    restoreUser,
    restoreMany,
    restoreAll,
    permanentDelete,
    permanentDeleteMany,
    emptyBin,
  } = useBinUserBehavior();

  // Seleção — responsabilidade exclusiva de seleção de ids
  const binSelection = useBinUserSelection();

  // Ações e UI
  const {
    // Restore individual
    restorePanel,
    restoringId,
    handleRestoreUser,
    handleConfirmRestore,

    // Restore bulk
    bulkRestorePanel,
    restoringIds,
    handleOpenBulkRestore,
    handleConfirmBulkRestore,

    // Restore all
    restoreAllPanel,
    isRestoringAll,
    handleOpenRestoreAll,
    handleConfirmRestoreAll,

    // Permanent delete individual
    permanentDeletePanel,
    deletingId,
    handlePermanentDelete,
    handleConfirmPermanentDelete,

    // Permanent delete bulk
    bulkPermanentDeletePanel,
    deletingIds,
    handleOpenBulkPermanentDelete,
    handleConfirmBulkPermanentDelete,

    // Empty bin
    emptyBinPanel,
    isEmptyingBin,
    handleOpenEmptyBin,
    handleConfirmEmptyBin,

    // Mobile
    handleRowClick,

    // Export
    handleExport,
    isExporting,
    isExportPanelOpen,
    confirmExport,
    closeExportPanel,
    selectedTheme,
  } = useBinUserManagementActions({
    filteredUsers,
    restoreUser,
    restoreMany,
    restoreAll,
    permanentDelete,
    permanentDeleteMany,
    emptyBin,
    onRestored: (id) => console.log("usuário restaurado:", id),
    // Limpa seleção após bulk restore concluir, mantendo selectionMode ativo
    onRestoredMany: (ids) => {
      binSelection.clearSelection();
      console.log("usuários restaurados:", ids);
    },
    onRestoredAll: () => console.log("todos restaurados"),
    onDeleted: (id) => console.log("excluído permanentemente:", id),
    // Limpa seleção após bulk delete concluir, mantendo selectionMode ativo
    onDeletedMany: (ids) => {
      binSelection.clearSelection();
      console.log("excluídos permanentemente:", ids);
    },
    onEmptied: () => console.log("lixeira esvaziada"),
  });

  // Tabela
  const columnVisibilityModel = useMemo(
    () => getBinUsersColumnVisibility({ isTabletDown, isMobileLargeDown }),
    [isTabletDown, isMobileLargeDown],
  );

  // Há algum id selecionado — exibe opção "Limpar seleção" no header da coluna
  const hasSelection = !binSelection.selection.isEmpty;

  const columns = useMemo(
    () =>
      getBinUsersColumns({
        onRestore: handleRestoreUser,
        onPermanentDelete: handlePermanentDelete,
        deletingId,
        deletingIds,
        restoringId,
        restoringIds,
        isTabletDown,
        selectionMode: binSelection.selectionMode,
        onEnterSelectionMode: binSelection.enterSelectionMode,
        onExitSelectionMode: binSelection.exitSelectionMode,
        selectedIds: binSelection.selection.selectedIds,
        onToggleSelect: binSelection.selection.toggle,
        onClearSelection: binSelection.clearSelection,
        onTogglePageSelection: () =>
          binSelection.togglePageSelection(filteredUsers),
        isPageFullySelected: binSelection.isPageFullySelected(filteredUsers),
        hasSelection,
      }),
    [
      handleRestoreUser,
      handlePermanentDelete,
      deletingId,
      deletingIds,
      restoringId,
      restoringIds,
      isTabletDown,
      binSelection,
      filteredUsers,
      hasSelection,
    ],
  );

  const isFilterActive = searchQuery.length > 0;
  const bulkCount = binSelection.selection.count;
  const restoreTargetName = restorePanel.payload?.name ?? "este usuário";
  const deleteTargetName = permanentDeletePanel.payload?.name ?? "este usuário";

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <div className={styles.binContainer}>
          <BinUsersHeader
            title="Lixeira de Usuários"
            subtitle="Usuários deletados que podem ser restaurados ou removidos permanentemente"
            deletedUsers={totalUsers}
          />

          <div className={styles.contentBox}>
            <BinUsersControls
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onRestoreAll={totalUsers > 0 ? handleOpenRestoreAll : undefined}
              onEmptyBin={totalUsers > 0 ? handleOpenEmptyBin : undefined}
              onExport={() => handleExport("xlsx")}
              isRestoreAllLoading={isRestoringAll}
              isEmptyBinLoading={isEmptyingBin}
              isExporting={isExporting}
              selectionMode={binSelection.selectionMode}
              selectionCount={bulkCount}
              onEnterSelectionMode={binSelection.enterSelectionMode}
              onExitSelectionMode={binSelection.exitSelectionMode}
              onBulkRestore={handleOpenBulkRestore}
              onBulkDelete={handleOpenBulkPermanentDelete}
            />

            <BinUsersTable
              columns={columns}
              columnVisibilityModel={columnVisibilityModel}
              users={filteredUsers}
              totalItems={totalUsers}
              isLoading={isListLoading || isListFetching}
              onRowClick={isTabletDown ? handleRowClick : undefined}
              height="100%"
              maxHeight="100%"
              isFilterActive={isFilterActive}
              deletingId={deletingId}
              deletingIds={deletingIds}
              restoringId={restoringId}
              restoringIds={restoringIds}
              isTabletDown={isTabletDown}
              paginationModel={paginationModel}
              onPaginationModelChange={handlePaginationModelChange}
            />
          </div>
        </div>
      </div>

      {/* Painel de confirmação — restaurar individual */}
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

      {/* Painel de confirmação — restaurar em massa */}
      <ConfirmationFloatingPanel
        isOpen={bulkRestorePanel.isOpen}
        onClose={bulkRestorePanel.close}
        onConfirm={() =>
          handleConfirmBulkRestore(
            Array.from(binSelection.selection.selectedIds),
          )
        }
        title="Restaurar usuários selecionados"
        description={textHighlight(
          `Restaurar ${bulkCount} ${bulkCount === 1 ? "usuário selecionado" : "usuários selecionados"}? Eles voltarão à lista de usuários ativos.`,
          [String(bulkCount)],
        )}
        confirmText={`Restaurar ${bulkCount === 1 ? "1 usuário" : `${bulkCount} usuários`}`}
        cancelText="Cancelar"
        icon={LuRotateCcw}
        iconSize={32}
      />

      {/* Painel de confirmação — restaurar todos */}
      <ConfirmationFloatingPanel
        isOpen={restoreAllPanel.isOpen}
        onClose={restoreAllPanel.close}
        onConfirm={handleConfirmRestoreAll}
        title="Restaurar todos os usuários"
        description={textHighlight(
          `Restaurar todos os usuários da lixeira? Eles voltarão para a lista de usuários.`,
          [`todos`],
        )}
        confirmText="Restaurar todos"
        cancelText="Cancelar"
        icon={LuRotateCcw}
        iconSize={32}
        isLoading={isRestoringAll}
      />

      {/* Painel de confirmação — excluir permanentemente individual */}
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

      {/* Painel de confirmação — excluir permanentemente em massa */}
      <ConfirmationFloatingPanel
        isOpen={bulkPermanentDeletePanel.isOpen}
        onClose={bulkPermanentDeletePanel.close}
        onConfirm={() =>
          handleConfirmBulkPermanentDelete(
            Array.from(binSelection.selection.selectedIds),
          )
        }
        title="Excluir permanentemente selecionados"
        description={textHighlight(
          `Excluir permanentemente ${bulkCount} ${bulkCount === 1 ? "usuário selecionado" : "usuários selecionados"}? Esta ação não pode ser desfeita.`,
          [String(bulkCount)],
        )}
        confirmText={`Excluir ${bulkCount === 1 ? "1 usuário" : `${bulkCount} usuários`}`}
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
      />

      {/* Painel de confirmação — esvaziar lixeira */}
      <ConfirmationFloatingPanel
        isOpen={emptyBinPanel.isOpen}
        onClose={emptyBinPanel.close}
        onConfirm={handleConfirmEmptyBin}
        title="Esvaziar lixeira"
        description={textHighlight(
          `Excluir permanentemente todos os ${totalUsers} usuário${totalUsers !== 1 ? "s" : ""} da lixeira? Esta ação não pode ser desfeita.`,
          [`todos os ${totalUsers}`],
        )}
        confirmText="Esvaziar lixeira"
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
        isLoading={isEmptyingBin}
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
