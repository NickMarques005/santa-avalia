import React from "react";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import styles from "./ManageBinEventsPage.module.scss";
import BinEventsHeader from "./components/BinEventsHeader";
import BinEventsControls from "./components/BinEventsControls";
import AdminEventsViewRenderer from "@/features/admin/components/AdminEventsViewRenderer";
import NoAdminEventsFoundFallback from "@/features/admin/components/NoAdminEventsFoundFallback";
import useBinEventBehavior from "./hooks/useBinEventBehavior";
import useBinEventSelection from "./hooks/useBinEventSelection";
import useAdminEventsBinManagementActions from "./hooks/useAdminEventsBinManagementActions";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { textHighlight } from "@/shared/utils/string/textHighlight";
import { LuRotateCcw, LuTrash2 } from "react-icons/lu";

const ManageBinEventsPage: React.FC = () => {
  const {
    filters,
    events,
    totalEvents,
    paginationControls,
    isListLoading,
    isListFetching,
    restoreEvent,
    restoreMany,
    restoreAll,
    permanentDelete,
    permanentDeleteMany,
    emptyBin,
  } = useBinEventBehavior();

  const { searchControls, viewToggleControls, viewToggleOptions } = filters;

  const eventSelection = useBinEventSelection();

  const {
    handleCardAction,
    restorePanel,
    restoringId,
    handleConfirmRestore,
    bulkRestorePanel,
    restoringIds,
    handleOpenBulkRestore,
    handleConfirmBulkRestore,
    restoreAllPanel,
    isRestoringAll,
    handleOpenRestoreAll,
    handleConfirmRestoreAll,
    permanentDeletePanel,
    deletingId,
    handleConfirmPermanentDelete,
    bulkPermanentDeletePanel,
    deletingIds,
    handleOpenBulkPermanentDelete,
    handleConfirmBulkPermanentDelete,
    emptyBinPanel,
    isEmptyingBin,
    handleOpenEmptyBin,
    handleConfirmEmptyBin,
  } = useAdminEventsBinManagementActions({
    restoreEvent,
    restoreMany,
    restoreAll,
    permanentDelete,
    permanentDeleteMany,
    emptyBin,
    onRestoredMany: () => eventSelection.clearSelection(),
    onDeletedMany: () => eventSelection.clearSelection(),
  });

  const pendingIds = new Set<string>([...restoringIds, ...deletingIds]);
  if (restoringId) pendingIds.add(restoringId);
  if (deletingId) pendingIds.add(deletingId);

  const viewMode = viewToggleControls.selected ?? "grid";
  const bulkCount = eventSelection.selection.count;
  const restoreTargetName = restorePanel.payload?.name ?? "este evento";
  const deleteTargetName = permanentDeletePanel.payload?.name ?? "este evento";
  // Com busca ativa, totalEvents conta só o resultado da busca — a lixeira
  // pode ter itens mesmo com 0 resultados, e "esvaziar" apaga tudo.
  const binMayHaveItems = totalEvents > 0 || filters.isFilterActive;
  // Excluir evento apaga em cascata: no lote e no esvaziar, o aceite explícito substitui a frase digitada.
  const cascadeAcknowledgement = "Entendo que os projetos, formulários e avaliações vinculados também serão apagados.";
  const emptyBinConfirmText = filters.isFilterActive
    ? "Esvaziar lixeira"
    : `Excluir ${totalEvents === 1 ? "1 evento" : `${totalEvents} eventos`}`;

  return (
    <>
      <ScreenFrame withBody={false}>
        <div className={styles.binContainer}>
          <BinEventsHeader />

          <div className={styles.contentBox}>
            <BinEventsControls
              searchQuery={searchControls.search}
              onSearchChange={searchControls.onSearchChange}
              viewMode={viewMode}
              onViewModeChange={viewToggleControls.onChange}
              viewToggleOptions={viewToggleOptions}
              onRestoreAll={binMayHaveItems ? handleOpenRestoreAll : undefined}
              onEmptyBin={binMayHaveItems ? handleOpenEmptyBin : undefined}
              isRestoreAllLoading={isRestoringAll}
              isEmptyBinLoading={isEmptyingBin}
              selectionMode={eventSelection.selectionMode}
              selectionCount={bulkCount}
              onEnterSelectionMode={eventSelection.enterSelectionMode}
              onExitSelectionMode={eventSelection.exitSelectionMode}
              onBulkRestore={handleOpenBulkRestore}
              onBulkDelete={handleOpenBulkPermanentDelete}
            />

            <AdminEventsViewRenderer
              viewMode={viewMode}
              mode="bin"
              events={events}
              isLoading={isListLoading || isListFetching}
              currentPage={paginationControls.currentPage}
              totalPages={paginationControls.totalPages}
              onPageChange={paginationControls.onPageChange}
              selectionMode={eventSelection.selectionMode}
              selectedIds={eventSelection.selection.selectedIds}
              pendingIds={pendingIds}
              onToggleSelect={eventSelection.selection.toggle}
              onAction={handleCardAction}
              emptyComponent={
                <NoAdminEventsFoundFallback
                  mode="bin"
                  isFilterActive={filters.isFilterActive}
                  onClearFilters={searchControls.clearSearch}
                />
              }
            />
          </div>
        </div>
      </ScreenFrame>

      <ConfirmationFloatingPanel
        isOpen={restorePanel.isOpen}
        onClose={restorePanel.close}
        onConfirm={handleConfirmRestore}
        title="Restaurar evento"
        description={textHighlight(
          `Restaurar "${restoreTargetName}"? O evento voltará à lista de eventos ativos.`,
          [restoreTargetName],
        )}
        confirmText="Restaurar"
        cancelText="Cancelar"
        icon={LuRotateCcw}
        iconSize={32}
      />

      <ConfirmationFloatingPanel
        isOpen={bulkRestorePanel.isOpen}
        onClose={bulkRestorePanel.close}
        onConfirm={() =>
          handleConfirmBulkRestore(
            Array.from(eventSelection.selection.selectedIds),
          )
        }
        title="Restaurar eventos selecionados"
        description={textHighlight(
          `Restaurar ${bulkCount} ${bulkCount === 1 ? "evento selecionado" : "eventos selecionados"}? Eles voltarão à lista de eventos ativos.`,
          [String(bulkCount)],
        )}
        confirmText={`Restaurar ${bulkCount === 1 ? "1 evento" : `${bulkCount} eventos`}`}
        cancelText="Cancelar"
        icon={LuRotateCcw}
        iconSize={32}
      />

      <ConfirmationFloatingPanel
        isOpen={restoreAllPanel.isOpen}
        onClose={restoreAllPanel.close}
        onConfirm={handleConfirmRestoreAll}
        title="Restaurar todos os eventos"
        description={textHighlight(
          `Restaurar todos os eventos da lixeira? Eles voltarão para a lista de eventos.`,
          [`todos`],
        )}
        confirmText="Restaurar todos"
        cancelText="Cancelar"
        icon={LuRotateCcw}
        iconSize={32}
        isLoading={isRestoringAll}
      />

      <ConfirmationFloatingPanel
        isOpen={permanentDeletePanel.isOpen}
        onClose={permanentDeletePanel.close}
        onConfirm={handleConfirmPermanentDelete}
        title="Excluir permanentemente"
        description={textHighlight(
          `Excluir permanentemente "${deleteTargetName}"? Todos os projetos, formulários e avaliações vinculados também serão perdidos. Esta ação não pode ser desfeita.`,
          [deleteTargetName],
        )}
        confirmText="Excluir permanentemente"
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
        requireValidation
        validationValue={deleteTargetName}
        validationInputTitle={`Digite "${deleteTargetName}" para confirmar`}
      />

      <ConfirmationFloatingPanel
        isOpen={bulkPermanentDeletePanel.isOpen}
        onClose={bulkPermanentDeletePanel.close}
        onConfirm={() =>
          handleConfirmBulkPermanentDelete(
            Array.from(eventSelection.selection.selectedIds),
          )
        }
        title="Excluir permanentemente selecionados"
        description={textHighlight(
          `Excluir permanentemente ${bulkCount} ${bulkCount === 1 ? "evento selecionado" : "eventos selecionados"}? Projetos, formulários e avaliações vinculados também serão perdidos. Esta ação não pode ser desfeita.`,
          [String(bulkCount)],
        )}
        confirmText={`Excluir ${bulkCount === 1 ? "1 evento" : `${bulkCount} eventos`}`}
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
        acknowledgementLabel={cascadeAcknowledgement}
      />

      <ConfirmationFloatingPanel
        isOpen={emptyBinPanel.isOpen}
        onClose={emptyBinPanel.close}
        onConfirm={handleConfirmEmptyBin}
        title="Esvaziar lixeira"
        description={textHighlight(
          filters.isFilterActive
            ? "Excluir permanentemente todos os eventos da lixeira — não só os da busca atual? Projetos, formulários e avaliações vinculados também serão perdidos. Esta ação não pode ser desfeita."
            : `Excluir permanentemente todos os ${totalEvents} evento${totalEvents !== 1 ? "s" : ""} da lixeira? Projetos, formulários e avaliações vinculados também serão perdidos. Esta ação não pode ser desfeita.`,
          [filters.isFilterActive ? "todos os eventos da lixeira" : `todos os ${totalEvents}`],
        )}
        confirmText={emptyBinConfirmText}
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
        isLoading={isEmptyingBin}
        acknowledgementLabel={cascadeAcknowledgement}
      />
    </>
  );
};

export default ManageBinEventsPage;
