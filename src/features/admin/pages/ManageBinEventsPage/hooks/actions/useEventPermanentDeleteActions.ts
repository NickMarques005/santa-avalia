import { useCallback, useState } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import type { AdminEventItem } from "@/features/events/types/event.item.types";

interface UseEventPermanentDeleteActionsParams {
  permanentDelete: (id: string) => Promise<unknown>;
  permanentDeleteMany: (ids: string[]) => Promise<unknown>;
  emptyBin: () => Promise<unknown>;
  onDeleted?: (eventId: string) => void;
  onDeletedMany?: (ids: string[]) => void;
  onEmptied?: () => void;
}

export function useEventPermanentDeleteActions({
  permanentDelete,
  permanentDeleteMany,
  emptyBin,
  onDeleted,
  onDeletedMany,
  onEmptied,
}: UseEventPermanentDeleteActionsParams) {
  const permanentDeletePanel = useOverlayPanelToggle<AdminEventItem>();
  const bulkPermanentDeletePanel = useOverlayPanelToggle();
  const emptyBinPanel = useOverlayPanelToggle();
  const toast = useRequestToast();

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());
  const [isEmptyingBin, setIsEmptyingBin] = useState(false);

  const handlePermanentDelete = useCallback(
    (event: AdminEventItem) => permanentDeletePanel.open(event),
    [permanentDeletePanel],
  );

  const handleConfirmPermanentDelete = useCallback(async () => {
    const event = permanentDeletePanel.payload;
    if (!event) return;

    permanentDeletePanel.close();
    setDeletingId(event.id);
    try {
      await permanentDelete(event.id);
      toast.success(`"${event.name}" foi excluído permanentemente.`);
      onDeleted?.(event.id);
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Erro ao excluir evento permanentemente.",
      );
    } finally {
      setDeletingId(null);
    }
  }, [permanentDeletePanel, permanentDelete, toast, onDeleted]);

  const handleOpenBulkPermanentDelete = useCallback(
    () => bulkPermanentDeletePanel.open(),
    [bulkPermanentDeletePanel],
  );

  const handleConfirmBulkPermanentDelete = useCallback(
    async (ids: string[]) => {
      if (ids.length === 0) return;

      const count = ids.length;
      bulkPermanentDeletePanel.close();
      setDeletingIds(new Set(ids));
      try {
        await permanentDeleteMany(ids);
        toast.success(
          count === 1
            ? "1 evento excluído permanentemente."
            : `${count} eventos excluídos permanentemente.`,
        );
        onDeletedMany?.(ids);
      } catch (err) {
        toast.error(
          err instanceof Error
            ? err.message
            : "Erro ao excluir eventos permanentemente.",
        );
      } finally {
        setDeletingIds(new Set());
      }
    },
    [bulkPermanentDeletePanel, permanentDeleteMany, toast, onDeletedMany],
  );

  const handleOpenEmptyBin = useCallback(
    () => emptyBinPanel.open(),
    [emptyBinPanel],
  );

  const handleConfirmEmptyBin = useCallback(async () => {
    emptyBinPanel.close();
    setIsEmptyingBin(true);
    try {
      await emptyBin();
      toast.success("Lixeira esvaziada.");
      onEmptied?.();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Erro ao esvaziar a lixeira.",
      );
    } finally {
      setIsEmptyingBin(false);
    }
  }, [emptyBinPanel, emptyBin, toast, onEmptied]);

  return {
    permanentDeletePanel,
    deletingId,
    handlePermanentDelete,
    handleConfirmPermanentDelete,
    bulkPermanentDeletePanel,
    deletingIds,
    handleOpenBulkPermanentDelete,
    handleConfirmBulkPermanentDelete,
    emptyBinPanel,
    isEmptyingBin,
    handleOpenEmptyBin,
    handleConfirmEmptyBin,
  };
}
