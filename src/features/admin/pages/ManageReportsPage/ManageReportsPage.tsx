import React, { useMemo } from "react";
import { LuCircleCheck, LuFileText, LuTrash2, LuTriangleAlert, LuUnlink } from "react-icons/lu";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import AdminManageHeader from "@/features/admin/components/AdminManageHeader";
import AdminReportsViewRenderer from "@/features/admin/components/AdminReportsViewRenderer";
import { useAdminReportSelection } from "@/features/admin/hooks/useAdminReportSelection";
import { useAdminReportCardActions } from "@/features/admin/hooks/useAdminReportCardActions";
import AdminReportActionPanels from "@/features/admin/components/AdminReportActionPanels";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { textHighlight } from "@/shared/utils/string/textHighlight";
import useAdminReportBehavior, { PAGE_SIZE } from "./hooks/useAdminReportBehavior";
import useAdminReportManagementActions from "./hooks/useAdminReportManagementActions";
import ManageReportsControls from "./components/ManageReportsControls";
import ManageReportsOverview from "./components/ManageReportsOverview";
import ManageReportsTable from "./components/ManageReportsTable";
import NoReportsFoundFallback from "./components/NoReportsFoundFallback";
import ReportsAttentionBanner from "./components/ReportsAttentionBanner";
import {
  getManageReportsColumns,
  getManageReportsColumnVisibility,
} from "./components/ManageReportsTableColumns";
import type { AdminReportCardReport } from "@/features/admin/components/_cards/adminReportCard.types";
import styles from "./ManageReportsPage.module.scss";

const ManageReportsPage: React.FC = () => {
  const { isTabletDown, isLaptopDown, isMobileLargeDown } = useResponsive();

  const {
    filters,
    reports,
    totalReports,
    stats,
    filterOptions,
    paginationControls,
    isListLoading,
    isListFetching,
    isStatsLoading,
    removeManyReports,
    revokeManyShares,
  } = useAdminReportBehavior();

  const selection = useAdminReportSelection();

  const cardActions = useAdminReportCardActions();
  const actions = useAdminReportManagementActions({
    removeManyReports,
    revokeManyShares,
    onTrashedMany: () => selection.clearSelection(),
  });

  const { bulkTrashPanel, bulkRevokePanel } = actions;
  const { handleCardAction } = cardActions;
  const trashingId = cardActions.trash.trashingId;

  const pendingIds = useMemo(() => {
    const ids = new Set<string>(actions.trashingIds);
    if (trashingId) ids.add(trashingId);
    if (cardActions.retryingId) ids.add(cardActions.retryingId);
    return ids;
  }, [actions.trashingIds, trashingId, cardActions.retryingId]);

  const viewMode = filters.viewToggleControls.selected ?? "table";
  const isTableView = viewMode === "table";
  // Tabela: checkboxes sempre visíveis e barra de lote com ao menos 1 selecionado; grade: modo de seleção.
  const showSelectionBar = isTableView ? selection.selection.count > 0 : selection.selectionMode;
  const selectedCount = selection.selection.count;
  const selectedIds = Array.from(selection.selection.selectedIds);
  const isLoading = isListLoading || isListFetching;

  const handleRowClick = (report: AdminReportCardReport) => handleCardAction("view", report);

  const columns = useMemo(
    () =>
      getManageReportsColumns({
        onAction: handleCardAction,
        isTabletDown,
        selectionMode: isTableView,
        selectedIds: selection.selection.selectedIds,
        onToggleSelect: selection.selection.toggle,
        onTogglePageSelection: () => selection.togglePageSelection(reports),
        isPageFullySelected: selection.isPageFullySelected(reports),
        pendingIds,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [handleCardAction, isTabletDown, isTableView, selection.selection.selectedIds, reports, pendingIds],
  );

  return (
    <>
      <ScreenFrame withBody={false}>
        <div className={styles.reportsContainer}>
          <AdminManageHeader
            title="Gerenciar Relatórios"
            subtitle="Acompanhe, baixe e organize os relatórios gerados na plataforma"
            icon={LuFileText}
            stats={[
              { key: "total", icon: LuFileText, value: stats?.total ?? 0, label: "Total" },
              { key: "saved", icon: LuCircleCheck, value: stats?.persisted ?? 0, label: "Salvos", tone: "success" },
              { key: "failed", icon: LuTriangleAlert, value: stats?.failed ?? 0, label: "Falhas", tone: "danger" },
            ]}
          />

          <div className={styles.contentBox}>
            <ReportsAttentionBanner
              failed={stats?.failed ?? 0}
              stuck={stats?.stuck ?? 0}
              onSeeFailed={() => filters.lifecycleControls.onChange("failed")}
              onSeeInProgress={() => filters.lifecycleControls.onChange("in_progress")}
            />

            <ManageReportsOverview stats={stats} isLoading={isStatsLoading} />

            <ManageReportsControls
              filters={filters}
              filterOptions={filterOptions}
              totalCount={totalReports}
              selectionMode={selection.selectionMode}
              showSelectionBar={showSelectionBar}
              selectionCount={selectedCount}
              isPageFullySelected={selection.isPageFullySelected(reports)}
              onEnterSelectionMode={selection.enterSelectionMode}
              onExitSelectionMode={selection.exitSelectionMode}
              onTogglePageSelection={() => selection.togglePageSelection(reports)}
              onBulkTrash={actions.handleOpenBulkTrash}
              onBulkRevokeShares={actions.handleOpenBulkRevoke}
            />

            {isTableView ? (
              <ManageReportsTable
                columns={columns}
                reports={reports}
                totalItems={totalReports}
                isLoading={isLoading}
                selectedIds={selection.selection.selectedIds}
                onRowClick={handleRowClick}
                columnVisibilityModel={getManageReportsColumnVisibility({ isLaptopDown, isTabletDown, isMobileLargeDown })}
                isFilterActive={filters.isFilterActive}
                onClearFilters={filters.resetFilters}
                pageSize={PAGE_SIZE}
                paginationModel={{ page: paginationControls.currentPage - 1, pageSize: PAGE_SIZE }}
                onPaginationModelChange={(model) => paginationControls.onPageChange(model.page + 1)}
              />
            ) : (
              <AdminReportsViewRenderer
                mode="manage"
                reports={reports}
                isLoading={isLoading}
                currentPage={paginationControls.currentPage}
                totalPages={paginationControls.totalPages}
                onPageChange={paginationControls.onPageChange}
                selectionMode={selection.selectionMode}
                selectedIds={selection.selection.selectedIds}
                pendingIds={pendingIds}
                onToggleSelect={selection.selection.toggle}
                onAction={handleCardAction}
                emptyComponent={
                  <NoReportsFoundFallback isFilterActive={filters.isFilterActive} onClearFilters={filters.resetFilters} />
                }
              />
            )}
          </div>
        </div>
      </ScreenFrame>

      <AdminReportActionPanels actions={cardActions} />

      <ConfirmationFloatingPanel
        isOpen={bulkTrashPanel.isOpen}
        onClose={bulkTrashPanel.close}
        onConfirm={() => actions.handleConfirmBulkTrash(selectedIds)}
        title="Mover relatórios selecionados para a lixeira"
        description={textHighlight(
          `Mover ${selectedCount} ${selectedCount === 1 ? "relatório selecionado" : "relatórios selecionados"} para a lixeira? Só relatórios salvos ou com falha são movidos; eles poderão ser restaurados em até 30 dias.`,
          [String(selectedCount)],
        )}
        confirmText={`Mover ${selectedCount === 1 ? "1 relatório" : `${selectedCount} relatórios`}`}
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
      />

      <ConfirmationFloatingPanel
        isOpen={bulkRevokePanel.isOpen}
        onClose={bulkRevokePanel.close}
        onConfirm={() => actions.handleConfirmBulkRevoke(selectedIds)}
        isLoading={actions.isRevokingShares}
        title="Revogar links de compartilhamento"
        description={textHighlight(
          `Revogar todos os links ativos de ${selectedCount} ${selectedCount === 1 ? "relatório selecionado" : "relatórios selecionados"}? Quem tem o link deixa de conseguir baixar o arquivo.`,
          [String(selectedCount)],
        )}
        confirmText="Revogar links"
        cancelText="Cancelar"
        danger
        icon={LuUnlink}
        iconSize={32}
      />
    </>
  );
};

export default ManageReportsPage;
