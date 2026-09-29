import { useCallback, useState } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import type { AdminEventItem } from "@/features/events/types/event.item.types";

interface UseEventRestoreActionsParams {
  restoreEvent: (id: string) => Promise<unknown>;
  restoreMany: (ids: string[]) => Promise<unknown>;
  restoreAll: () => Promise<unknown>;
  onRestored?: (eventId: string) => void;
  onRestoredMany?: (ids: string[]) => void;
  onRestoredAll?: () => void;
}

export function useEventRestoreActions({
  restoreEvent,
  restoreMany,
  restoreAll,
  onRestored,
  onRestoredMany,
  onRestoredAll,
}: UseEventRestoreActionsParams) {
  const restorePanel = useOverlayPanelToggle<AdminEventItem>();
  const bulkRestorePanel = useOverlayPanelToggle();
  const restoreAllPanel = useOverlayPanelToggle();
  const toast = useRequestToast();

  const [restoringId, setRestoringId] = useState<string | null>(null);
  const [restoringIds, setRestoringIds] = useState<Set<string>>(new Set());
  const [isRestoringAll, setIsRestoringAll] = useState(false);

  const handleRestoreEvent = useCallback(
    (event: AdminEventItem) => restorePanel.open(event),
    [restorePanel],
  );

  const handleConfirmRestore = useCallback(async () => {
    const event = restorePanel.payload;
    if (!event) return;

    restorePanel.close();
    setRestoringId(event.id);
    try {
      await restoreEvent(event.id);
      toast.success(`"${event.name}" foi restaurado.`);
      onRestored?.(event.id);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Erro ao restaurar evento.",
      );
    } finally {
      setRestoringId(null);
    }
  }, [restorePanel, restoreEvent, toast, onRestored]);

  const handleOpenBulkRestore = useCallback(
    () => bulkRestorePanel.open(),
    [bulkRestorePanel],
  );

  const handleConfirmBulkRestore = useCallback(
    async (ids: string[]) => {
      if (ids.length === 0) return;

      const count = ids.length;
      bulkRestorePanel.close();
      setRestoringIds(new Set(ids));
      try {
        await restoreMany(ids);
        toast.success(
          count === 1
            ? "1 evento restaurado."
            : `${count} eventos restaurados.`,
        );
        onRestoredMany?.(ids);
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : "Erro ao restaurar eventos.",
        );
      } finally {
        setRestoringIds(new Set());
      }
    },
    [bulkRestorePanel, restoreMany, toast, onRestoredMany],
  );

  const handleOpenRestoreAll = useCallback(
    () => restoreAllPanel.open(),
    [restoreAllPanel],
  );

  const handleConfirmRestoreAll = useCallback(async () => {
    restoreAllPanel.close();
    setIsRestoringAll(true);
    try {
      await restoreAll();
      toast.success("Todos os eventos foram restaurados.");
      onRestoredAll?.();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Erro ao restaurar eventos.",
      );
    } finally {
      setIsRestoringAll(false);
    }
  }, [restoreAllPanel, restoreAll, toast, onRestoredAll]);

  return {
    restorePanel,
    restoringId,
    handleRestoreEvent,
    handleConfirmRestore,
    bulkRestorePanel,
    restoringIds,
    handleOpenBulkRestore,
    handleConfirmBulkRestore,
    restoreAllPanel,
    isRestoringAll,
    handleOpenRestoreAll,
    handleConfirmRestoreAll,
  };
}
