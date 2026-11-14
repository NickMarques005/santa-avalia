import { useCallback, useState } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";

interface UseUserDeleteActionsParams {
  removeManyUsers: (ids: string[]) => Promise<unknown>;
  onDeletedMany?: (ids: string[]) => void;
}

// Remoção em lote (a de um usuário só fica em useAdminUserTrash, compartilhada com o Painel).
export function useUserDeleteActions({ removeManyUsers, onDeletedMany }: UseUserDeleteActionsParams) {
  const bulkDeletePanel = useOverlayPanelToggle();
  const toast = useRequestToast();
  // Ids em remoção (loader inline nas linhas afetadas)
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());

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
    bulkDeletePanel,
    deletingIds,
    handleOpenBulkDelete,
    handleConfirmBulkDelete,
  };
}
