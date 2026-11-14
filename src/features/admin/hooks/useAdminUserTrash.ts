import { useCallback, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useRemoveUserToTrash } from "@/features/admin/services/userManagement/useRemoveUserToTrash.api";
import type { AppUser } from "@/features/user/types/user.types";

/** Mover um usuário para a lixeira, com confirmação. Serve ao Painel e a Gerenciar usuários. */
export function useAdminUserTrash() {
  const qc = useQueryClient();
  const toast = useRequestToast();
  const panel = useOverlayPanelToggle<AppUser>();
  const [trashingId, setTrashingId] = useState<string | null>(null);

  const { mutateAsync } = useRemoveUserToTrash({
    onSuccess(_data, id) {
      qc.invalidateQueries({ queryKey: ["admin", "users", "list"] });
      qc.invalidateQueries({ queryKey: ["admin", "users", "stats"] });
      qc.invalidateQueries({ queryKey: ["admin", "users", "bin"] });
      qc.removeQueries({ queryKey: ["admin", "users", id] });
    },
  });

  const confirm = useCallback(async () => {
    const user = panel.payload;
    if (!user) return;
    panel.close();
    setTrashingId(user.id);
    try {
      await mutateAsync(user.id);
      toast.success(`"${user.name ?? "Usuário"}" foi movido para a lixeira.`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro ao remover usuário.");
    } finally {
      setTrashingId(null);
    }
  }, [panel, mutateAsync, toast]);

  return { panel, trashingId, open: panel.open, confirm };
}
