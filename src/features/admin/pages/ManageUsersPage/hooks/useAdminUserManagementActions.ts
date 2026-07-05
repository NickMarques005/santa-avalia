import { useCallback } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useExportPanel } from "@/features/export/hooks/useExportPanel";
import { useUserEditActions } from "./actions/useUserEditActions";
import { useUserDeleteActions } from "./actions/useUserDeleteActions";
import { useUserCreateActions } from "./actions/useUserCreateActions";
import type { AppUser } from "@/shared/types/user/user.types";
import type {
  AdminUser,
  CreateAdminUserPayload,
  UpdateAdminUserPayload,
} from "@/shared/types/features/admin/adminUser.types";
import type { Response } from "@/shared/types/api/response.types";
import type { EditUserFormValues } from "@/features/admin/components/EditUserFloatingPanel/types";
import type { CreateUserFormValues } from "@/features/admin/components/CreateUserFloatingPanel/types";
import type { UserExportFormat } from "@/features/export/hooks/useUsersExport";

export interface UseAdminUserManagementActionsParams {
  filteredUsers: AppUser[];
  createUser: (payload: CreateAdminUserPayload) => Promise<Response<AdminUser>>;
  updateUser: (
    id: string,
    payload: UpdateAdminUserPayload,
  ) => Promise<Response<AdminUser>>;
  removeUser: (id: string) => Promise<Response<null>>;
  removeManyUsers: (ids: string[]) => Promise<unknown>;
  isCreating: boolean;
  isUpdating: boolean;
  onDeleted?: (userId: string) => void;
  onDeletedMany?: (ids: string[]) => void;
  onSaved?: (userId: string, data: EditUserFormValues) => void;
  onCreated?: (data: CreateUserFormValues) => void;
}

export const useAdminUserManagementActions = ({
  filteredUsers,
  createUser,
  updateUser,
  removeUser,
  removeManyUsers,
  isCreating,
  isUpdating,
  onDeleted,
  onDeletedMany,
  onSaved,
  onCreated,
}: UseAdminUserManagementActionsParams) => {
  const edit = useUserEditActions({ updateUser, isUpdating, onSaved });
  const remove = useUserDeleteActions({
    removeUser,
    removeManyUsers,
    onDeleted,
    onDeletedMany,
  });
  const create = useUserCreateActions({ createUser, isCreating, onCreated });

  // Mobile details panel
  const mobileDetailsPanel = useOverlayPanelToggle<AppUser>();
  const handleRowClick = useCallback(
    (user: AppUser) => mobileDetailsPanel.open(user),
    [mobileDetailsPanel],
  );

  // Exportação
  const {
    isPanelOpen: isExportPanelOpen,
    isExporting,
    openExportPanel,
    confirmExport,
    closePanel: closeExportPanel,
    selectedTheme,
    setSelectedTheme,
  } = useExportPanel({
    onError: (err) => console.error("Erro ao exportar:", err),
  });

  const handleExport = useCallback(
    (format: UserExportFormat = "xlsx") => {
      openExportPanel("users", filteredUsers, format);
    },
    [openExportPanel, filteredUsers],
  );

  return {
    // Edit
    editPanel: edit.editPanel,
    handleEditUser: edit.handleEditUser,
    handleSaveUser: edit.handleSaveUser,
    isEditLoading: edit.isEditLoading,

    // Delete individual
    deletePanel: remove.deletePanel,
    deletingId: remove.deletingId,
    handleDeleteUser: remove.handleDeleteUser,
    handleConfirmDelete: remove.handleConfirmDelete,

    // Delete bulk
    bulkDeletePanel: remove.bulkDeletePanel,
    deletingIds: remove.deletingIds,
    handleOpenBulkDelete: remove.handleOpenBulkDelete,
    handleConfirmBulkDelete: remove.handleConfirmBulkDelete,

    // Create
    createPanel: create.createPanel,
    handleCreateUser: create.handleCreateUser,
    isCreateLoading: create.isCreateLoading,

    // Mobile
    mobileDetailsPanel,
    handleRowClick,

    // Export
    handleExport,
    isExporting,
    isExportPanelOpen,
    confirmExport,
    closeExportPanel,
    selectedTheme,
    setSelectedTheme,
  } as const;
};

export default useAdminUserManagementActions;
