import { useCallback, useState } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import type { AdminEventItem } from "@/features/events/types/event.item.types";
import type { Response } from "@/shared/types/api/response.types";

interface UseEventTrashActionsParams {
  removeEvent: (id: string) => Promise<Response<null>>;
  removeManyEvents: (ids: string[]) => Promise<unknown>;
  onTrashed?: (eventId: string) => void;
  onTrashedMany?: (ids: string[]) => void;
}

export function useEventTrashActions({
  removeEvent,
  removeManyEvents,
  onTrashed,
  onTrashedMany,
}: UseEventTrashActionsParams) {
  const trashPanel = useOverlayPanelToggle<AdminEventItem>();
  const bulkTrashPanel = useOverlayPanelToggle();
  const toast = useRequestToast();

  // trashingId — id do card em remoção individual (loader inline no card)
  const [trashingId, setTrashingId] = useState<string | null>(null);
  // trashingIds — Set de ids em remoção em massa
  const [trashingIds, setTrashingIds] = useState<Set<string>>(new Set());

  // Individual
  const handleTrashEvent = useCallback(
    (event: AdminEventItem) => trashPanel.open(event),
    [trashPanel],
  );

  const handleConfirmTrash = useCallback(async () => {
    const event = trashPanel.payload;
    if (!event) return;

    const eventName = event.name ?? "Evento";
    trashPanel.close();
    setTrashingId(event.id);
    try {
      await removeEvent(event.id);
      toast.success(`"${eventName}" foi movido para a lixeira.`);
      onTrashed?.(event.id);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Erro ao mover evento para a lixeira.";
      toast.error(message);
    } finally {
      setTrashingId(null);
    }
  }, [trashPanel, removeEvent, toast, onTrashed]);

  // Em massa
  const handleOpenBulkTrash = useCallback(() => {
    bulkTrashPanel.open();
  }, [bulkTrashPanel]);

  const handleConfirmBulkTrash = useCallback(
    async (ids: string[]) => {
      if (ids.length === 0) return;

      const count = ids.length;
      bulkTrashPanel.close();
      setTrashingIds(new Set(ids));
      try {
        await removeManyEvents(ids);
        toast.success(
          count === 1
            ? "1 evento movido para a lixeira."
            : `${count} eventos movidos para a lixeira.`,
        );
        onTrashedMany?.(ids);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Erro ao mover eventos para a lixeira.";
        toast.error(message);
      } finally {
        setTrashingIds(new Set());
      }
    },
    [bulkTrashPanel, removeManyEvents, toast, onTrashedMany],
  );

  return {
    // Individual
    trashPanel,
    trashingId,
    handleTrashEvent,
    handleConfirmTrash,
    // Bulk
    bulkTrashPanel,
    trashingIds,
    handleOpenBulkTrash,
    handleConfirmBulkTrash,
  };
}
