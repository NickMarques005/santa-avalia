import React, { useMemo } from "react";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import styles from "./ManageUsersPage.module.scss";
import AdminManageHeader from "@/features/admin/components/AdminManageHeader";
import { FaCircleCheck, FaClock, FaUsers, FaUsersGear } from "react-icons/fa6";
import ManageUsersControls from "./components/ManageUsersControls/ManageUsersControls";
import {
  getManageUsersColumns,
  getManageUsersColumnVisibility,
} from "./components/ManageUsersTableColumns/ManageUsersTableColumns";
import ManageUsersTable from "./components/ManageUsersTable";
import useAdminUserManagementActions from "./hooks/useAdminUserManagementActions";
import useAppUserBehavior from "./hooks/useAppUserBehavior";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { LuTrash2 } from "react-icons/lu";
import EditUserFloatingPanel from "../../components/EditUserFloatingPanel";
import CreateUserFloatingPanel from "../../components/CreateUserFloatingPanel";
import MobileUserDetailsFloatingPanel from "../../components/MobileUserDetailsFloatingPanel";
import { textHighlight } from "@/shared/utils/string/textHighlight";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ChooseExportThemeFloatingPanel from "@/features/export/components/ChooseExportThemeFloatingPanel";
import { useAdminUserSelection } from "./hooks/useAdminUserSelection";
import { useGetPendingAdminRequestCount } from "@/features/admin/services/requests/useGetPendingAdminRequestCount.api";

const ManageUsersPage: React.FC = () => {
  const { isTabletDown, isMobileLargeDown } = useResponsive();

  const {
    filteredUsers,
    totalUsers,
    stats,
    categories,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    emailUnverifiedOnly,
    toggleEmailUnverifiedOnly,
    isListLoading,
    isListFetching,
    paginationModel,
    handlePaginationModelChange,
    createUser,
    updateUser,
    removeUser,
    removeManyUsers,
    isCreating,
    isUpdating,
  } = useAppUserBehavior();

  const { data: pendingRequestData } = useGetPendingAdminRequestCount();
  const pendingRequestCount = pendingRequestData?.data?.pending ?? 0;

  const userSelection = useAdminUserSelection();

  const {
    editPanel,
    deletePanel,
    createPanel,
    mobileDetailsPanel,
    handleEditUser,
    handleSaveUser,
    handleDeleteUser,
    handleConfirmDelete,
    handleCreateUser,
    handleRowClick,
    isEditLoading,
    isCreateLoading,
    deletingId,
    deletingIds,
    bulkDeletePanel,
    handleOpenBulkDelete,
    handleConfirmBulkDelete,
    handleExport,
    isExporting,
    isExportPanelOpen,
    confirmExport,
    closeExportPanel,
    selectedTheme,
  } = useAdminUserManagementActions({
    filteredUsers,
    createUser,
    updateUser,
    removeUser,
    removeManyUsers,
    isCreating,
    isUpdating,
    onDeleted: (id) => console.log("usuário deletado:", id),
    onDeletedMany: (ids) => {
      userSelection.clearSelection();
      console.log("usuários deletados:", ids);
    },
    onSaved: (id, data) => console.log("usuário atualizado:", id, data),
    onCreated: (data) => console.log("usuário criado:", data),
  });

  const columnVisibilityModel = useMemo(
    () => getManageUsersColumnVisibility({ isTabletDown, isMobileLargeDown }),
    [isTabletDown, isMobileLargeDown],
  );

  const hasSelection = !userSelection.selection.isEmpty;

  const columns = useMemo(
    () =>
      getManageUsersColumns({
        onEdit: handleEditUser,
        onDelete: handleDeleteUser,
        deletingId,
        deletingIds,
        isTabletDown,
        selectionMode: userSelection.selectionMode,
        onEnterSelectionMode: userSelection.enterSelectionMode,
        onExitSelectionMode: userSelection.exitSelectionMode,
        selectedIds: userSelection.selection.selectedIds,
        onToggleSelect: userSelection.selection.toggle,
        onClearSelection: userSelection.clearSelection,
        onTogglePageSelection: () =>
          userSelection.togglePageSelection(filteredUsers),
        isPageFullySelected: userSelection.isPageFullySelected(filteredUsers),
        hasSelection,
      }),
    [
      handleEditUser,
      handleDeleteUser,
      deletingId,
      deletingIds,
      isTabletDown,
      userSelection,
      filteredUsers,
      hasSelection,
    ],
  );

  const isFilterActive = searchQuery.length > 0 || selectedCategory !== "all";
  const deleteTargetName = deletePanel.payload?.name ?? "este usuário";
  const bulkCount = userSelection.selection.count;

  return (
    <>
      <ScreenFrame withBody={false}>
        <div className={styles.usersContainer}>
          <AdminManageHeader
            title="Gerenciar Usuários"
            subtitle="Gerencie e monitore todos os usuários da plataforma"
            icon={FaUsersGear}
            stats={[
              { key: "total", icon: FaUsers, value: stats.total, label: "Total", tone: "indigo" },
              { key: "active", icon: FaCircleCheck, value: stats.active, label: "Ativos", tone: "success" },
              { key: "pending", icon: FaClock, value: stats.awaitingApproval, label: "Pendentes", tone: "amber" },
            ]}
          />

          <div className={styles.contentBox}>
            <ManageUsersControls
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onCreateUser={createPanel.open}
              onExport={() => handleExport("xlsx")}
              isExporting={isExporting}
              pendingRequestCount={pendingRequestCount}
              selectionMode={userSelection.selectionMode}
              selectionCount={bulkCount}
              onEnterSelectionMode={userSelection.enterSelectionMode}
              onExitSelectionMode={userSelection.exitSelectionMode}
              onBulkDelete={handleOpenBulkDelete}
              emailUnverifiedOnly={emailUnverifiedOnly}
              onToggleEmailUnverifiedOnly={toggleEmailUnverifiedOnly}
            />

            <ManageUsersTable
              columns={columns}
              totalItems={totalUsers}
              columnVisibilityModel={columnVisibilityModel}
              users={filteredUsers}
              isLoading={isListLoading || isListFetching}
              onRowClick={isTabletDown ? handleRowClick : undefined}
              height="100%"
              maxHeight="100%"
              isFilterActive={isFilterActive}
              deletingId={deletingId}
              deletingIds={deletingIds}
              isTabletDown={isTabletDown}
              paginationModel={paginationModel}
              onPaginationModelChange={handlePaginationModelChange}
            />
          </div>
        </div>
      </ScreenFrame>

      <CreateUserFloatingPanel
        isOpen={createPanel.isOpen}
        onClose={createPanel.close}
        onSave={handleCreateUser}
        isLoading={isCreateLoading}
      />

      <EditUserFloatingPanel
        isOpen={editPanel.isOpen}
        onClose={editPanel.close}
        user={editPanel.payload}
        onSave={handleSaveUser}
        isLoading={isEditLoading}
        primaryButtonScheme={"admin"}
      />

      <MobileUserDetailsFloatingPanel
        isOpen={mobileDetailsPanel.isOpen}
        onClose={mobileDetailsPanel.close}
        user={mobileDetailsPanel.payload}
        onEdit={handleEditUser}
        onDelete={handleDeleteUser}
        deletingId={deletingId}
      />

      <ConfirmationFloatingPanel
        isOpen={deletePanel.isOpen}
        onClose={deletePanel.close}
        onConfirm={handleConfirmDelete}
        title="Remover usuário"
        description={textHighlight(
          `Remover "${deleteTargetName}"? O usuário será enviado para a Lixeira e poderá ser recuperado posteriormente.`,
          [deleteTargetName],
        )}
        confirmText="Remover"
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
      />

      <ConfirmationFloatingPanel
        isOpen={bulkDeletePanel.isOpen}
        onClose={bulkDeletePanel.close}
        onConfirm={() =>
          handleConfirmBulkDelete(
            Array.from(userSelection.selection.selectedIds),
          )
        }
        title="Remover usuários selecionados"
        description={textHighlight(
          `Remover ${bulkCount} ${bulkCount === 1 ? "usuário selecionado" : "usuários selecionados"}? Eles serão enviados para a Lixeira e poderão ser recuperados posteriormente.`,
          [String(bulkCount)],
        )}
        confirmText={`Remover ${bulkCount === 1 ? "1 usuário" : `${bulkCount} usuários`}`}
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
    </>
  );
};

export default ManageUsersPage;
