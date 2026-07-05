import React from "react";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import styles from "./ManageRequestsPage.module.scss";
import ManageRequestsHeader from "./components/ManageRequestsHeader/ManageRequestsHeader";
import AdminRequestControls from "./components/AdminRequestControls/AdminRequestControls";
import AdminRequestTable from "./components/AdminRequestTable/AdminRequestTable";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import RejectRequestFloatingPanel from "@/features/invitation/components/RejectRequestFloatingPanel";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { getAdminRequestColumnVisibility } from "./components/AdminRequestTableColumns/AdminRequestTableColumns";
import { useRequestsBehavior } from "./hooks/useRequestsBehavior";
import { useRequestManagementActions } from "./hooks/useRequestManagementActions";
import { useAdminRequestSelection } from "./hooks/useAdminRequestSelection";
import { LuCheck, LuTrash2 } from "react-icons/lu";
import { textHighlight } from "@/shared/utils/string/textHighlight";

const ManageRequestsPage: React.FC = () => {
  const {
    requests,
    stats,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    filterBy,
    setFilterBy,
    statusFilter,
    committedStatusFilter,
    setStatusFilter,
    isLoading,
    isFetching,
    isFilterActive,
    paginationModel,
    handlePaginationModelChange,
    approveRequest,
    rejectRequest,
    deleteRequest,
    isApproving,
    isRejecting,
    isDeleting,
    approveManyRequests,
    deleteManyRequests,
    isApprovingMany,
    isDeletingMany,
    refetch,
  } = useRequestsBehavior();

  const requestSelection = useAdminRequestSelection();

  const {
    approvePanel,
    handleOpenApprove,
    handleConfirmApprove,
    rejectPanel,
    handleOpenReject,
    rejectForm,
    deletePanel,
    handleOpenDelete,
    handleConfirmDelete,
    deletingId,
    batchApprovePanel,
    handleOpenBatchApprove,
    handleConfirmBatchApprove,
    batchDeletePanel,
    handleOpenBatchDelete,
    handleConfirmBatchDelete,
  } = useRequestManagementActions({
    approveRequest,
    rejectRequest,
    deleteRequest,
    isApproving,
    isRejecting,
    isDeleting,
    approveManyRequests,
    deleteManyRequests,
    isApprovingMany,
    isDeletingMany,
    onDeletedMany: (ids) => {
      requestSelection.clearSelection();
      console.log("solicitações deletadas:", ids);
    },
    onApprovedMany: (ids) => {
      requestSelection.clearSelection();
      console.log("solicitações aprovadas:", ids);
    },
  });

  const { isTabletDown, isMobileLargeDown } = useResponsive();

  const columnVisibilityModel = getAdminRequestColumnVisibility({
    isTabletDown,
    isMobileLargeDown,
  });

  const bulkCount = requestSelection.selection.count;

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <div className={styles.invitationsContainer}>
          <ManageRequestsHeader
            totalInvitations={stats.total}
            pendingInvitations={stats.pending}
            urgentInvitations={stats.urgent}
          />

          <div className={styles.contentBox}>
            <AdminRequestControls
              sortBy={sortBy}
              onSortChange={setSortBy}
              filterBy={filterBy}
              onFilterChange={setFilterBy}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />

            <AdminRequestTable
              requests={requests}
              totalItems={stats.total}
              isLoading={isLoading || isFetching}
              isFilterActive={isFilterActive}
              statusFilter={committedStatusFilter}
              isMobileLargeDown={isMobileLargeDown}
              isTabletDown={isTabletDown}
              paginationModel={paginationModel}
              onPaginationModelChange={handlePaginationModelChange}
              columnVisibilityModel={columnVisibilityModel}
              deletingId={deletingId}
              onRefresh={refetch}
              onApprove={(id) => {
                const request = requests.find((r) => r.id === id);
                if (request) handleOpenApprove(request);
              }}
              onReject={(id) => {
                const request = requests.find((r) => r.id === id);
                if (request) handleOpenReject(request);
              }}
              onDelete={(id) => {
                const request = requests.find((r) => r.id === id);
                if (request) handleOpenDelete(request);
              }}
              // Seleção
              selectionMode={requestSelection.selectionMode}
              selectedIds={requestSelection.selection.selectedIds}
              selectionCount={bulkCount}
              onToggleSelect={requestSelection.selection.toggle}
              onTogglePageSelection={() =>
                requestSelection.togglePageSelection(requests)
              }
              isPageFullySelected={requestSelection.isPageFullySelected(
                requests,
              )}
              hasSelection={!requestSelection.selection.isEmpty}
              onClearSelection={requestSelection.clearSelection}
              onEnterSelectionMode={requestSelection.enterSelectionMode}
              onExitSelectionMode={requestSelection.exitSelectionMode}
              // Batch
              onBatchApprove={handleOpenBatchApprove}
              onBatchDelete={handleOpenBatchDelete}
              isApprovingMany={isApprovingMany}
              isDeletingMany={isDeletingMany}
            />
          </div>
        </div>
      </div>

      {/* Approve individual */}
      <ConfirmationFloatingPanel
        isOpen={approvePanel.isOpen}
        onClose={approvePanel.close}
        onConfirm={handleConfirmApprove}
        isLoading={isApproving}
        title="Aprovar solicitação"
        scheme="admin"
        description={
          approvePanel.payload ? (
            <>
              Tem certeza que deseja aprovar a solicitação de{" "}
              <strong>{approvePanel.payload.requester.name}</strong>?
            </>
          ) : (
            "Tem certeza que deseja aprovar esta solicitação?"
          )
        }
        confirmText="Aprovar"
        cancelText="Cancelar"
        danger={false}
        icon={LuCheck}
      />

      {/* Reject */}
      <RejectRequestFloatingPanel
        isOpen={rejectPanel.isOpen}
        onClose={rejectPanel.close}
        onConfirm={rejectForm.submit}
        isLoading={isRejecting}
        requestTitle={rejectPanel.payload?.title}
        reason={rejectForm.reason}
        onReasonChange={rejectForm.setReason}
        error={rejectForm.error}
      />

      {/* Delete individual */}
      <ConfirmationFloatingPanel
        isOpen={deletePanel.isOpen}
        onClose={deletePanel.close}
        onConfirm={handleConfirmDelete}
        isLoading={isDeleting}
        title="Excluir solicitação"
        description={
          deletePanel.payload ? (
            <>
              Excluir a solicitação de{" "}
              <strong>{deletePanel.payload.requester.name}</strong>? Esta ação
              não pode ser desfeita.
            </>
          ) : (
            "Tem certeza que deseja excluir esta solicitação?"
          )
        }
        confirmText="Excluir"
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
      />

      {/* Approve batch */}
      <ConfirmationFloatingPanel
        isOpen={batchApprovePanel.isOpen}
        onClose={batchApprovePanel.close}
        onConfirm={() =>
          handleConfirmBatchApprove(
            Array.from(requestSelection.selection.selectedIds),
          )
        }
        isLoading={isApprovingMany}
        title="Aprovar solicitações selecionadas"
        scheme="admin"
        description={textHighlight(
          `Aprovar ${bulkCount} ${bulkCount === 1 ? "solicitação selecionada" : "solicitações selecionadas"}? Esta ação não pode ser desfeita.`,
          [String(bulkCount)],
        )}
        confirmText={`Aprovar ${bulkCount === 1 ? "1 solicitação" : `${bulkCount} solicitações`}`}
        cancelText="Cancelar"
        danger={false}
        icon={LuCheck}
      />

      {/* Delete batch */}
      <ConfirmationFloatingPanel
        isOpen={batchDeletePanel.isOpen}
        onClose={batchDeletePanel.close}
        onConfirm={() =>
          handleConfirmBatchDelete(
            Array.from(requestSelection.selection.selectedIds),
          )
        }
        isLoading={isDeletingMany}
        title="Excluir solicitações selecionadas"
        description={textHighlight(
          `Excluir ${bulkCount} ${bulkCount === 1 ? "solicitação selecionada" : "solicitações selecionadas"}? Esta ação não pode ser desfeita.`,
          [String(bulkCount)],
        )}
        confirmText={`Excluir ${bulkCount === 1 ? "1 solicitação" : `${bulkCount} solicitações`}`}
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
      />
    </section>
  );
};

export default ManageRequestsPage;
