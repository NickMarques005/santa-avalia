import { useCallback, useState } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import type { AdminEventItem } from "@/features/events/types/event.item.types";

interface UseEventArchiveActionsParams {
  archiveEvent: (id: string) => Promise<unknown>;
  unarchiveEvent: (id: string) => Promise<unknown>;
  archiveManyEvents: (ids: string[]) => Promise<unknown>;
  unarchiveManyEvents: (ids: string[]) => Promise<unknown>;
  onChanged?: (ids: string[]) => void;
}

export type EventArchiveAction = "archive" | "unarchive";

export interface EventArchivePayload {
  event: AdminEventItem;
  action: EventArchiveAction;
}

/**
 * Arquivar/desarquivar mudam o que os participantes veem e podem fazer no
 * evento — passam por ConfirmationFloatingPanel (individual e em lote).
 */
export function useEventArchiveActions({
  archiveEvent,
  unarchiveEvent,
  archiveManyEvents,
  unarchiveManyEvents,
  onChanged,
}: UseEventArchiveActionsParams) {
  const toast = useRequestToast();
  const archivePanel = useOverlayPanelToggle<EventArchivePayload>();
  const bulkArchivePanel = useOverlayPanelToggle<EventArchiveAction>();

  // archivingId — id do card em arquivamento/desarquivamento individual
  const [archivingId, setArchivingId] = useState<string | null>(null);
  // archivingIds — Set de ids em arquivamento/desarquivamento em massa
  const [archivingIds, setArchivingIds] = useState<Set<string>>(new Set());

  const handleArchiveEvent = useCallback(
    async (event: AdminEventItem) => {
      setArchivingId(event.id);
      try {
        await archiveEvent(event.id);
        toast.success(`"${event.name}" foi arquivado.`);
        onChanged?.([event.id]);
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : "Erro ao arquivar evento.",
        );
      } finally {
        setArchivingId(null);
      }
    },
    [archiveEvent, toast, onChanged],
  );

  const handleUnarchiveEvent = useCallback(
    async (event: AdminEventItem) => {
      setArchivingId(event.id);
      try {
        await unarchiveEvent(event.id);
        toast.success(`"${event.name}" foi desarquivado.`);
        onChanged?.([event.id]);
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : "Erro ao desarquivar evento.",
        );
      } finally {
        setArchivingId(null);
      }
    },
    [unarchiveEvent, toast, onChanged],
  );

  const handleBulkArchive = useCallback(
    async (ids: string[]) => {
      if (ids.length === 0) return;
      setArchivingIds(new Set(ids));
      try {
        await archiveManyEvents(ids);
        toast.success(
          ids.length === 1
            ? "1 evento arquivado."
            : `${ids.length} eventos arquivados.`,
        );
        onChanged?.(ids);
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : "Erro ao arquivar eventos.",
        );
      } finally {
        setArchivingIds(new Set());
      }
    },
    [archiveManyEvents, toast, onChanged],
  );

  const handleBulkUnarchive = useCallback(
    async (ids: string[]) => {
      if (ids.length === 0) return;
      setArchivingIds(new Set(ids));
      try {
        await unarchiveManyEvents(ids);
        toast.success(
          ids.length === 1
            ? "1 evento desarquivado."
            : `${ids.length} eventos desarquivados.`,
        );
        onChanged?.(ids);
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : "Erro ao desarquivar eventos.",
        );
      } finally {
        setArchivingIds(new Set());
      }
    },
    [unarchiveManyEvents, toast, onChanged],
  );

  const handleConfirmArchive = useCallback(() => {
    const payload = archivePanel.payload;
    if (!payload) return;
    archivePanel.close();
    if (payload.action === "archive") void handleArchiveEvent(payload.event);
    else void handleUnarchiveEvent(payload.event);
  }, [archivePanel, handleArchiveEvent, handleUnarchiveEvent]);

  const handleConfirmBulkArchive = useCallback(
    (ids: string[]) => {
      const action = bulkArchivePanel.payload;
      if (!action) return;
      bulkArchivePanel.close();
      if (action === "archive") void handleBulkArchive(ids);
      else void handleBulkUnarchive(ids);
    },
    [bulkArchivePanel, handleBulkArchive, handleBulkUnarchive],
  );

  return {
    archivingId,
    archivingIds,
    archivePanel,
    bulkArchivePanel,
    openArchive: (event: AdminEventItem) => archivePanel.open({ event, action: "archive" }),
    openUnarchive: (event: AdminEventItem) => archivePanel.open({ event, action: "unarchive" }),
    openBulkArchive: () => bulkArchivePanel.open("archive"),
    openBulkUnarchive: () => bulkArchivePanel.open("unarchive"),
    handleConfirmArchive,
    handleConfirmBulkArchive,
  };
}
