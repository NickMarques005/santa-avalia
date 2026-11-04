import React, { useMemo } from "react";
import { LuCircleCheck, LuFileText, LuTrash2, LuTriangleAlert, LuUnlink } from "react-icons/lu";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import ReportShareLinkFloatingPanel from "@/features/reports/components/ReportShareLinkFloatingPanel";
import AdminManageHeader from "@/features/admin/components/AdminManageHeader";
import AdminReportsViewRenderer from "@/features/admin/components/AdminReportsViewRenderer";
import { useAdminReportSelection } from "@/features/admin/hooks/useAdminReportSelection";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { textHighlight } from "@/shared/utils/string/textHighlight";
import useAdminReportBehavior, { PAGE_SIZE } from "./hooks/useAdminReportBehavior";
import useAdminReportManagementActions from "./hooks/useAdminReportManagementActions";
import ManageReportsControls from "./components/ManageReportsControls";
import ManageReportsOverview from "./components/ManageReportsOverview";
import ManageReportsTable from "./components/ManageReportsTable";
import ReportDetailsFloatingPanel from "./components/ReportDetailsFloatingPanel";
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
    removeReport,
    removeManyReports,
    revokeManyShares,
    retryReport,
  } = useAdminReportBehavior();

  const selection = useAdminReportSelection();

  const actions = useAdminReportManagementActions({
    removeReport,
    removeManyReports,
    revokeManyShares,
    retryReport,
    onTrashedMany: () => selection.clearSelection(),
  });

  const { detailsPanel, trashPanel, bulkTrashPanel, bulkRevokePanel } = actions;

  const pendingIds = useMemo(() => {
    const ids = new Set<string>(actions.trashingIds);
    if (actions.trashingId) ids.add(actions.trashingId);
    if (actions.retryingId) ids.add(actions.retryingId);
    return ids;
  }, [actions.trashingIds, actions.trashingId, actions.retryingId]);

  const viewMode = filters.viewToggleControls.selected ?? "table";
  const isTableView = viewMode === "table";
  // Tabela: checkboxes sempre visíveis e barra de lote com ao menos 1 selecionado; grade: modo de seleção.
  const showSelectionBar = isTableView ? selection.selection.count > 0 : selection.selectionMode;
  const selectedCount = selection.selection.count;
  const selectedIds = Array.from(selection.selection.selectedIds);
  const isLoading = isListLoading || isListFetching;

  const handleRowClick = (report: AdminReportCardReport) => actions.handleCardAction("view", report);

  const columns = useMemo(
    () =>
      getManageReportsColumns({
        onAction: actions.handleCardAction,
        isTabletDown,
        selectionMode: isTableView,
        selectedIds: selection.selection.selectedIds,
        onToggleSelect: selection.selection.toggle,
        onTogglePageSelection: () => selection.togglePageSelection(reports),
        isPageFullySelected: selection.isPageFullySelected(reports),
        pendingIds,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [actions.handleCardAction, isTabletDown, isTableView, selection.selection.selectedIds, reports, pendingIds],
  );

  const trashTargetTitle = trashPanel.payload?.title ?? "este relatório";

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
                onAction={actions.handleCardAction}
              />
            )}
          </div>
        </div>
      </ScreenFrame>

      <ReportDetailsFloatingPanel
        isOpen={detailsPanel.isOpen}
        onClose={detailsPanel.close}
        report={detailsPanel.payload?.report}
        initialTab={detailsPanel.payload?.tab}
        onAction={actions.handleCardAction}
      />

      <ReportShareLinkFloatingPanel {...actions.sharePanelProps} />

      <ConfirmationFloatingPanel
        isOpen={trashPanel.isOpen}
        onClose={trashPanel.close}
        onConfirm={actions.handleConfirmTrash}
        title="Mover relatório para a lixeira"
        description={textHighlight(
          `Mover "${trashTargetTitle}" para a lixeira? Os links de compartilhamento deixam de funcionar, e o relatório poderá ser restaurado em até 30 dias.`,
          [trashTargetTitle],
        )}
        confirmText="Mover para lixeira"
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
      />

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
