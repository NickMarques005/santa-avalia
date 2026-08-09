import { useCallback, useState } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import type { AppUser } from "@/features/user/types/user.types";
import type { Response } from "@/shared/types/api/response.types";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";

interface UseUserDeleteActionsParams {
  removeUser: (id: string) => Promise<Response<null>>;
  removeManyUsers: (ids: string[]) => Promise<unknown>;
  onDeleted?: (userId: string) => void;
  onDeletedMany?: (ids: string[]) => void;
}

export function useUserDeleteActions({
  removeUser,
  removeManyUsers,
  onDeleted,
  onDeletedMany,
}: UseUserDeleteActionsParams) {
  const deletePanel = useOverlayPanelToggle<AppUser>();
  const bulkDeletePanel = useOverlayPanelToggle();
  const toast = useRequestToast();

  // deletingId — id da linha em remoção individual (loader inline na row)
  const [deletingId, setDeletingId] = useState<string | null>(null);
  // deletingIds — Set de ids em remoção em massa (loader inline nas rows afetadas)
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());

  // Remoção individual
  const handleDeleteUser = useCallback(
    (user: AppUser) => deletePanel.open(user),
    [deletePanel],
  );

  const handleConfirmDelete = useCallback(async () => {
    const user = deletePanel.payload;
    if (!user) return;

    const userName = user.name ?? "Usuário";
    deletePanel.close();
    setDeletingId(user.id);
    try {
      await removeUser(user.id);
      toast.success(`"${userName}" foi movido para a lixeira.`);
      onDeleted?.(user.id);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Erro ao remover usuário.";
      toast.error(message);
    } finally {
      setDeletingId(null);
    }
  }, [deletePanel, removeUser, toast, onDeleted]);

  // Remoção em massa
  const handleOpenBulkDelete = useCallback(() => {
    bulkDeletePanel.open();
  }, [bulkDeletePanel]);

  const handleConfirmBulkDelete = useCallback(
    async (ids: string[]) => {
      if (ids.length === 0) return;

      const count = ids.length;
      bulkDeletePanel.close();
      setDeletingIds(new Set(ids));
      try {
        await removeManyUsers(ids);
        toast.success(
          count === 1
            ? "1 usuário movido para a lixeira."
            : `${count} usuários movidos para a lixeira.`,
        );
        onDeletedMany?.(ids);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Erro ao remover usuários.";
        toast.error(message);
      } finally {
        setDeletingIds(new Set());
      }
    },
    [bulkDeletePanel, removeManyUsers, toast, onDeletedMany],
  );

  return {
    // Individual
    deletePanel,
    deletingId,
    handleDeleteUser,
    handleConfirmDelete,
    // Bulk
    bulkDeletePanel,
    deletingIds,
    handleOpenBulkDelete,
    handleConfirmBulkDelete,
  };
}
