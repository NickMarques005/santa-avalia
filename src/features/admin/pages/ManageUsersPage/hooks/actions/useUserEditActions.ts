import { useCallback } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import type { AppUser } from "@/shared/types/user/user.types";
import type {
  AdminUser,
  UpdateAdminUserPayload,
} from "@/shared/types/features/admin/adminUser.types";
import type { Response } from "@/shared/types/api/response.types";
import type { EditUserFormValues } from "@/features/admin/components/EditUserFloatingPanel/types";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";

interface UseUserEditActionsParams {
  updateUser: (
    id: string,
    payload: UpdateAdminUserPayload,
  ) => Promise<Response<AdminUser>>;
  isUpdating: boolean;
  onSaved?: (userId: string, data: EditUserFormValues) => void;
}

export function useUserEditActions({
  updateUser,
  isUpdating,
  onSaved,
}: UseUserEditActionsParams) {
  const editPanel = useOverlayPanelToggle<AppUser>();
  const toast = useRequestToast();

  const handleEditUser = useCallback(
    (user: AppUser) => editPanel.open(user),
    [editPanel],
  );

  const handleSaveUser = useCallback(
    async (userId: string, data: EditUserFormValues) => {
      try {
        await updateUser(userId, {
          name: data.name,
          role: data.role,
          status: data.status,
        });
        editPanel.close();
        toast.success("Usuário atualizado com sucesso.");
        onSaved?.(userId, data);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Erro ao atualizar usuário.";
        toast.error(message);
      }
    },
    [updateUser, editPanel, toast, onSaved],
  );

  return {
    editPanel,
    handleEditUser,
    handleSaveUser,
    isEditLoading: isUpdating,
  };
}
