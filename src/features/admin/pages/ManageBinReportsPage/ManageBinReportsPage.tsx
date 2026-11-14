import React from "react";
import { LuClock, LuHardDrive, LuRotateCcw, LuSearchX, LuTrash2 } from "react-icons/lu";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";
import AdminManageHeader from "@/features/admin/components/AdminManageHeader";
import AdminReportsViewRenderer from "@/features/admin/components/AdminReportsViewRenderer";
import { useAdminReportSelection } from "@/features/admin/hooks/useAdminReportSelection";
import { formatStorageSize } from "@/features/reports/helpers/formatStorageSize";
import { textHighlight } from "@/shared/utils/string/textHighlight";
import useBinReportBehavior from "./hooks/useBinReportBehavior";
import useAdminReportsBinManagementActions from "./hooks/useAdminReportsBinManagementActions";
import BinReportsControls from "./components/BinReportsControls";
import styles from "./ManageBinReportsPage.module.scss";

const EMPTY_BIN_PHRASE = "excluir todos os relatórios";

const ManageBinReportsPage: React.FC = () => {
  const {
    filters,
    reports,
    totalReports,
    stats,
    paginationControls,
    isListLoading,
    isListFetching,
    restoreReport,
    restoreMany,
    restoreAll,
    permanentDelete,
    permanentDeleteMany,
    emptyBin,
    isRestoringAll,
    isPermanentDeleting,
    isPermanentDeletingMany,
    isEmptyingBin,
  } = useBinReportBehavior();

  const selection = useAdminReportSelection();

  const actions = useAdminReportsBinManagementActions({
    restoreReport,
    restoreMany,
    restoreAll,
    permanentDelete,
    permanentDeleteMany,
    emptyBin,
    onRestoredMany: () => selection.clearSelection(),
    onDeletedMany: () => selection.clearSelection(),
  });

  const { deletePanel, bulkDeletePanel, restoreAllPanel, emptyBinPanel } = actions;

  const selectedCount = selection.selection.count;
  const selectedIds = Array.from(selection.selection.selectedIds);
  const deleteTargetTitle = deletePanel.payload?.title ?? "este relatório";
  const isLoading = isListLoading || isListFetching;
  const bulkPhrase = `excluir ${selectedCount} ${selectedCount === 1 ? "relatório" : "relatórios"}`;

  return (
    <>
      <ScreenFrame withBody={false}>
        <div className={styles.binContainer}>
          <AdminManageHeader
            title="Lixeira de Relatórios"
            subtitle="Relatórios removidos da plataforma"
            icon={LuTrash2}
            stats={[
              { key: "count", icon: LuTrash2, value: stats?.count ?? 0, label: "Na lixeira" },
              { key: "size", icon: LuHardDrive, value: formatStorageSize(stats?.sizeKb), label: "A liberar", tone: "success" },
              { key: "expiring", icon: LuClock, value: stats?.expiringSoonCount ?? 0, label: "Expiram em 7 dias", tone: "danger" },
            ]}
          />

          <div className={styles.contentBox}>
            <BinReportsControls
              filters={filters}
              totalCount={totalReports}
              onRestoreAll={actions.handleOpenRestoreAll}
              onEmptyBin={actions.handleOpenEmptyBin}
              isRestoreAllLoading={isRestoringAll}
              isEmptyBinLoading={isEmptyingBin}
              selectionMode={selection.selectionMode}
              selectionCount={selectedCount}
              isPageFullySelected={selection.isPageFullySelected(reports)}
              onEnterSelectionMode={selection.enterSelectionMode}
              onExitSelectionMode={selection.exitSelectionMode}
              onTogglePageSelection={() => selection.togglePageSelection(reports)}
              onBulkRestore={() => actions.handleBulkRestore(selectedIds)}
              onBulkDelete={actions.handleOpenBulkDelete}
            />

            <AdminReportsViewRenderer
              mode="bin"
              reports={reports}
              isLoading={isLoading}
              currentPage={paginationControls.currentPage}
              totalPages={paginationControls.totalPages}
              onPageChange={paginationControls.onPageChange}
              selectionMode={selection.selectionMode}
              selectedIds={selection.selection.selectedIds}
              pendingIds={actions.pendingIds}
              onToggleSelect={selection.selection.toggle}
              onAction={actions.handleCardAction}
              emptyComponent={
                filters.isFilterActive ? (
                  <EmptyStateFallback
                    icon={<LuSearchX size={28} aria-hidden="true" />}
                    title="Nenhum relatório encontrado"
                    description="Nenhum relatório da lixeira corresponde aos filtros aplicados."
                    size="small"
                    centered
                    cta={
                      <Button variant="outline" scheme="admin" size="sm" onClick={filters.resetFilters}>
                        Limpar filtros
                      </Button>
                    }
                  />
                ) : (
                  <EmptyStateFallback
                    icon={<LuTrash2 size={28} aria-hidden="true" />}
                    title="A lixeira está vazia"
                    description="Relatórios removidos ficam aqui por 30 dias antes de serem excluídos de vez."
                    size="small"
                    centered
                  />
                )
              }
            />
          </div>
        </div>
      </ScreenFrame>

      <ConfirmationFloatingPanel
        isOpen={restoreAllPanel.isOpen}
        onClose={restoreAllPanel.close}
        onConfirm={actions.handleConfirmRestoreAll}
        isLoading={isRestoringAll}
        title="Restaurar todos os relatórios"
        description="Restaurar todos os relatórios da lixeira? Eles voltam à lista de relatórios e os links de compartilhamento voltam a funcionar."
        confirmText="Restaurar todos"
        cancelText="Cancelar"
        icon={LuRotateCcw}
        iconSize={32}
      />

      <ConfirmationFloatingPanel
        isOpen={deletePanel.isOpen}
        onClose={deletePanel.close}
        onConfirm={actions.handleConfirmPermanentDelete}
        isLoading={isPermanentDeleting}
        title="Excluir definitivamente"
        description={textHighlight(
          `Excluir "${deleteTargetTitle}" definitivamente? O arquivo e os links de compartilhamento serão apagados e essa ação não pode ser desfeita.`,
          [deleteTargetTitle],
        )}
        confirmText="Excluir definitivamente"
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
        requireValidation
        validationValue={deleteTargetTitle}
        validationInputTitle={`Digite "${deleteTargetTitle}" para confirmar`}
      />

      <ConfirmationFloatingPanel
        isOpen={bulkDeletePanel.isOpen}
        onClose={bulkDeletePanel.close}
        onConfirm={() => actions.handleConfirmBulkDelete(selectedIds)}
        isLoading={isPermanentDeletingMany}
        title="Excluir relatórios selecionados"
        description={textHighlight(
          `Excluir definitivamente ${selectedCount} ${selectedCount === 1 ? "relatório selecionado" : "relatórios selecionados"}? Os arquivos serão apagados e essa ação não pode ser desfeita.`,
          [String(selectedCount)],
        )}
        confirmText={`Excluir ${selectedCount === 1 ? "1 relatório" : `${selectedCount} relatórios`}`}
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
        requireValidation
        validationValue={bulkPhrase}
        validationInputTitle={`Digite "${bulkPhrase}" para confirmar`}
      />

      <ConfirmationFloatingPanel
        isOpen={emptyBinPanel.isOpen}
        onClose={emptyBinPanel.close}
        onConfirm={actions.handleConfirmEmptyBin}
        isLoading={isEmptyingBin}
        title="Esvaziar a lixeira"
        description={textHighlight(
          `Excluir definitivamente todos os ${stats?.count ?? totalReports} relatórios da lixeira${filters.isFilterActive ? " — não só os do filtro atual" : ""}? Os arquivos serão apagados e essa ação não pode ser desfeita.`,
          [`todos os ${stats?.count ?? totalReports}`],
        )}
        confirmText="Esvaziar lixeira"
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
        requireValidation
        validationValue={EMPTY_BIN_PHRASE}
        validationInputTitle={`Digite "${EMPTY_BIN_PHRASE}" para confirmar`}
      />
    </>
  );
};

export default ManageBinReportsPage;
