import React, { useMemo } from "react";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import styles from "./ManageUsersPage.module.scss";
import ManageUsersHeader from "./components/ManageUsersHeader/ManageUsersHeader";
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

const ManageUsersPage: React.FC = () => {
  const { isTabletDown, isMobileLargeDown } = useResponsive();

  const {
    filteredUsers,
    stats,
    categories,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    isLoading,
    setAppUsers,
  } = useAppUserBehavior();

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
    handleExport,
    isExporting,
    isExportPanelOpen,
    confirmExport,
    closeExportPanel,
    selectedTheme,
  } = useAdminUserManagementActions({
    setAppUsers,
    filteredUsers,
    onDeleted: (id) => console.log("usuário deletado:", id),
    onSaved: (id, data) => console.log("usuário atualizado:", id, data),
    onCreated: (data) => console.log("usuário criado:", data),
  });

  const columnVisibilityModel = useMemo(
    () => getManageUsersColumnVisibility({ isTabletDown, isMobileLargeDown }),
    [isTabletDown, isMobileLargeDown],
  );

  const columns = useMemo(
    () =>
      getManageUsersColumns({
        onEdit: handleEditUser,
        onDelete: handleDeleteUser,
        deletingId,
        isTabletDown,
      }),
    [handleEditUser, handleDeleteUser, deletingId, isTabletDown],
  );

  const deleteTargetName = deletePanel.payload?.name ?? "este usuário";

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <div className={styles.usersContainer}>
          <ManageUsersHeader
            title="Gerenciar Usuários"
            subtitle="Gerencie e monitore todos os usuários da plataforma"
            totalUsers={stats.total}
            activeUsers={stats.active}
            awaitingApprovalUsers={stats.awaitingApproval}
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
            />

            <ManageUsersTable
              columns={columns}
              columnVisibilityModel={columnVisibilityModel}
              users={filteredUsers}
              isLoading={isLoading}
              onRowClick={isTabletDown ? handleRowClick : undefined}
              height="100%"
              maxHeight="100%"
              isFilterActive={
                searchQuery.length > 0 || selectedCategory !== "all"
              }
              deletingId={deletingId}
              isTabletDown={isTabletDown}
            />
          </div>
        </div>
      </div>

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

export default ManageUsersPage;
