import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUpdateAdminUser } from "@/features/admin/services/userManagement/useUpdateAdminUser.api";
import type { AppUser } from "@/features/user/types/user.types";
import type { EditUserFormValues } from "@/features/admin/components/EditUserFloatingPanel/types";

/** Editar um usuário (nome, cargo, status) num painel. Serve ao Painel e a Gerenciar usuários. */
export function useAdminUserEdit() {
  const qc = useQueryClient();
  const toast = useRequestToast();
  const panel = useOverlayPanelToggle<AppUser>();

  const { mutateAsync, isPending } = useUpdateAdminUser({
    onSuccess(response, { id }) {
      qc.invalidateQueries({ queryKey: ["admin", "users", "list"] });
      qc.invalidateQueries({ queryKey: ["admin", "users", "stats"] });
      if (response.data) qc.setQueryData(["admin", "users", id], response.data);
    },
  });

  const save = useCallback(
    async (userId: string, data: EditUserFormValues) => {
      try {
        await mutateAsync({ id: userId, payload: { name: data.name, role: data.role, status: data.status } });
        panel.close();
        toast.success("Usuário atualizado com sucesso.");
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Erro ao atualizar usuário.");
      }
    },
    [mutateAsync, panel, toast],
  );

  return { panel, open: panel.open, save, isSaving: isPending };
}
