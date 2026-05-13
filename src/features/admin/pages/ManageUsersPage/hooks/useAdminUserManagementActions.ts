import { useCallback, useState } from "react";
import { AppUser } from "@/shared/types/user/user.types";
import { EditUserFormValues } from "@/features/admin/components/EditUserFloatingPanel/types";
import { CreateUserFormValues } from "@/features/admin/components/CreateUserFloatingPanel/types";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useMultiLoading } from "@/shared/hooks/loading/useMultiLoading";
import { useExportPanel } from "@/features/export/hooks/useExportPanel";
import { UserExportFormat } from "@/features/export/hooks/useUsersExport";

export interface UseAdminUserManagementActionsParams {
  setAppUsers: React.Dispatch<React.SetStateAction<AppUser[]>>;
  filteredUsers: AppUser[];
  onDeleted?: (userId: string) => void;
  onSaved?: (userId: string, data: EditUserFormValues) => void;
  onCreated?: (data: CreateUserFormValues) => void;
}

export const ADMIN_USER_MANAGEMENT_LOADING_KEYS = {
  EDIT: "edit",
  REMOVE: "remove",
  CREATE: "create",
} as const;

export const useAdminUserManagementActions = ({
  setAppUsers,
  filteredUsers,
  onDeleted,
  onSaved,
  onCreated,
}: UseAdminUserManagementActionsParams) => {
  const editPanel = useOverlayPanelToggle<AppUser>();
  const deletePanel = useOverlayPanelToggle<AppUser>();
  const createPanel = useOverlayPanelToggle();
  const mobileDetailsPanel = useOverlayPanelToggle<AppUser>();
  const { setSpecificLoading, isSpecificLoading } = useMultiLoading();
  const [deletingId, setDeletingId] = useState<string | null>(null);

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

  const handleEditUser = useCallback(
    (user: AppUser) => {
      editPanel.open(user);
    },
    [editPanel],
  );

  const handleSaveUser = useCallback(
    async (userId: string, data: EditUserFormValues) => {
      try {
        setSpecificLoading(ADMIN_USER_MANAGEMENT_LOADING_KEYS.EDIT, true);
        await new Promise((resolve) => setTimeout(resolve, 1200));
        setAppUsers((prev) =>
          prev.map((u) =>
            u.id === userId
              ? { ...u, name: data.name, role: data.role, status: data.status }
              : u,
          ),
        );
        onSaved?.(userId, data);
      } catch (err) {
        console.error(err);
      } finally {
        setSpecificLoading(ADMIN_USER_MANAGEMENT_LOADING_KEYS.EDIT, false);
      }
    },
    [setAppUsers, onSaved, setSpecificLoading],
  );

  const handleDeleteUser = useCallback(
    (user: AppUser) => {
      deletePanel.open(user);
    },
    [deletePanel],
  );

  const handleConfirmDelete = useCallback(async () => {
    const user = deletePanel.payload;
    if (!user) return;

    deletePanel.close();
    setDeletingId(user.id);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setAppUsers((prev) => prev.filter((u) => u.id !== user.id));
      onDeleted?.(user.id);
    } catch (err) {
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  }, [deletePanel, setAppUsers, onDeleted]);

  const handleCreateUser = useCallback(
    async (data: CreateUserFormValues) => {
      try {
        setSpecificLoading(ADMIN_USER_MANAGEMENT_LOADING_KEYS.CREATE, true);
        await new Promise((resolve) => setTimeout(resolve, 1400));
        const newUser: AppUser = {
          id: crypto.randomUUID(),
          name: data.name,
          username: data.username,
          email: data.email,
          role: data.role,
          status: data.skipVerification ? "active" : "inactive",
          providers: [],
          createdAt: new Date().toISOString(),
        };
        setAppUsers((prev) => [newUser, ...prev]);
        onCreated?.(data);
      } catch (err) {
        console.error(err);
      } finally {
        setSpecificLoading(ADMIN_USER_MANAGEMENT_LOADING_KEYS.CREATE, false);
      }
    },
    [setAppUsers, onCreated, setSpecificLoading],
  );

  const handleRowClick = useCallback(
    (user: AppUser) => {
      mobileDetailsPanel.open(user);
    },
    [mobileDetailsPanel],
  );

  return {
    // Painel
    editPanel,
    deletePanel,
    createPanel,
    mobileDetailsPanel,

    // Ações
    handleEditUser,
    handleSaveUser,
    handleDeleteUser,
    handleConfirmDelete,
    handleCreateUser,
    handleRowClick,
    deletingId,

    // Exportação
    handleExport,
    isExporting,
    isExportPanelOpen,
    confirmExport,
    closeExportPanel,
    selectedTheme,
    setSelectedTheme,

    // Carregamentos
    isEditLoading: isSpecificLoading(ADMIN_USER_MANAGEMENT_LOADING_KEYS.EDIT),
    isCreateLoading: isSpecificLoading(
      ADMIN_USER_MANAGEMENT_LOADING_KEYS.CREATE,
    ),
    isRemoveLoading: isSpecificLoading(
      ADMIN_USER_MANAGEMENT_LOADING_KEYS.REMOVE,
    ),
  } as const;
};

export default useAdminUserManagementActions;
