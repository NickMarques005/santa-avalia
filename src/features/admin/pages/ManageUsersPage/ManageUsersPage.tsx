import React, { useCallback, useMemo } from "react";
import type { AppUser } from "@/shared/types/user/user.types";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import styles from "./ManageUsersPage.module.scss";
import ManageHeader from "@/shared/components/composition/header/ManageHeader";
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
import CreateUserFloatingPanel from "./components/CreateUserFloatingPanel";
import MobileUserDetailsFloatingPanel from "./components/MobileUserDetailsFloatingPanel";
import { textHighlight } from "@/shared/utils/string/textHighlight";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ChooseExportThemeFloatingPanel from "@/features/admin/components/ChooseExportThemeFloatingPanel";
import { useAdminUserSelection } from "./hooks/useAdminUserSelection";
import { useGetPendingAdminRequestCount } from "@/features/admin/services/requests/useGetPendingAdminRequestCount.api";
import { useAdminUserEdit } from "@/features/admin/hooks/useAdminUserEdit";
import { useAdminUserTrash } from "@/features/admin/hooks/useAdminUserTrash";
import AdminUserActionPanels from "@/features/admin/components/AdminUserActionPanels";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { isSelfUser } from "@/features/admin/helpers/isSelfUser";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import AccessPolicyFloatingPanel from "./components/AccessPolicyFloatingPanel";

const ManageUsersPage: React.FC = () => {
  const { isTabletDown, isMobileLargeDown } = useResponsive();
  const accessPolicyPanel = useOverlayPanelToggle();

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
    removeManyUsers,
    isCreating,
  } = useAppUserBehavior();

  const { data: pendingRequestData } = useGetPendingAdminRequestCount();
  const pendingRequestCount = pendingRequestData?.data?.pending ?? 0;

  const userSelection = useAdminUserSelection();

  const {
    createPanel,
    mobileDetailsPanel,
    handleCreateUser,
    handleRowClick,
    isCreateLoading,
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
    removeManyUsers,
    isCreating,
    onDeletedMany: () => userSelection.clearSelection(),
  });

  const edit = useAdminUserEdit();
  const trash = useAdminUserTrash();
  const handleEditUser = edit.open;
  const handleDeleteUser = trash.open;
  const deletingId = trash.trashingId;

  const columnVisibilityModel = useMemo(
    () => getManageUsersColumnVisibility({ isTabletDown, isMobileLargeDown }),
    [isTabletDown, isMobileLargeDown],
  );

  const hasSelection = !userSelection.selection.isEmpty;

  // A própria conta não entra em "Remover" nem na seleção em lote (o backend também recusa).
  const { user: me } = useUser();
  const isSelf = useCallback((user: AppUser) => isSelfUser(user, me), [me]);
  const selectableUsers = useMemo(() => filteredUsers.filter((user) => !isSelf(user)), [filteredUsers, isSelf]);

  const columns = useMemo(
    () =>
      getManageUsersColumns({
        onEdit: handleEditUser,
        onDelete: handleDeleteUser,
        isSelf,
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
          userSelection.togglePageSelection(selectableUsers),
        isPageFullySelected: userSelection.isPageFullySelected(selectableUsers),
        hasSelection,
      }),
    [
      handleEditUser,
      handleDeleteUser,
      deletingId,
      deletingIds,
      isTabletDown,
      userSelection,
      selectableUsers,
      isSelf,
      hasSelection,
    ],
  );

  const isFilterActive = searchQuery.length > 0 || selectedCategory !== "all";
  const bulkCount = userSelection.selection.count;

  return (
    <>
      <ScreenFrame withBody={false}>
        <div className={styles.usersContainer}>
          <ManageHeader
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
              onOpenAccessPolicy={() => accessPolicyPanel.open()}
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

      <AdminUserActionPanels edit={edit} trash={trash} />

      <MobileUserDetailsFloatingPanel
        isOpen={mobileDetailsPanel.isOpen}
        onClose={mobileDetailsPanel.close}
        user={mobileDetailsPanel.payload}
        onEdit={handleEditUser}
        onDelete={handleDeleteUser}
        canDelete={!mobileDetailsPanel.payload || !isSelf(mobileDetailsPanel.payload)}
        deletingId={deletingId}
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

      <AccessPolicyFloatingPanel isOpen={accessPolicyPanel.isOpen} onClose={accessPolicyPanel.close} />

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
