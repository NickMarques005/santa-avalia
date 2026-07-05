import { useCallback } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import type {
  AdminUser,
  CreateAdminUserPayload,
} from "@/shared/types/features/admin/adminUser.types";
import type { Response } from "@/shared/types/api/response.types";
import type { CreateUserFormValues } from "@/features/admin/components/CreateUserFloatingPanel/types";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";

interface UseUserCreateActionsParams {
  createUser: (payload: CreateAdminUserPayload) => Promise<Response<AdminUser>>;
  isCreating: boolean;
  onCreated?: (data: CreateUserFormValues) => void;
}

export function useUserCreateActions({
  createUser,
  isCreating,
  onCreated,
}: UseUserCreateActionsParams) {
  const createPanel = useOverlayPanelToggle();
  const toast = useRequestToast();

  const handleCreateUser = useCallback(
    async (data: CreateUserFormValues) => {
      try {
        await createUser({
          name: data.name,
          email: data.email,
          role: data.role,
          username: data.username,
          skipVerification: data.skipVerification,
        });
        createPanel.close();
        toast.success("Usuário criado com sucesso.");
        onCreated?.(data);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Erro ao criar usuário.";
        toast.error(message);
      }
    },
    [createUser, createPanel, toast, onCreated],
  );

  return {
    createPanel,
    handleCreateUser,
    isCreateLoading: isCreating,
  };
}
