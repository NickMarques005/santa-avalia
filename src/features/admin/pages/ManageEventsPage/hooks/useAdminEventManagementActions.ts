import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useEventArchiveActions } from "./actions/useEventArchiveActions";
import { useEventTrashActions } from "./actions/useEventTrashActions";
import { getEventEditPath } from "@/shared/constants/paths/app/event/eventPaths";
import type { AdminEventItem } from "@/features/events/types/event.item.types";
import type {
  AdminEventCardActionContext,
  AdminEventMenuAction,
} from "@/features/admin/components/_cards/adminEventCard.types";
import type { Response } from "@/shared/types/api/response.types";

export interface UseAdminEventManagementActionsParams {
  archiveEvent: (id: string) => Promise<unknown>;
  unarchiveEvent: (id: string) => Promise<unknown>;
  archiveManyEvents: (ids: string[]) => Promise<unknown>;
  unarchiveManyEvents: (ids: string[]) => Promise<unknown>;
  removeEvent: (id: string) => Promise<Response<null>>;
  removeManyEvents: (ids: string[]) => Promise<unknown>;
  onChanged?: (ids: string[]) => void;
  onTrashedMany?: (ids: string[]) => void;
}

export function useAdminEventManagementActions({
  archiveEvent,
  unarchiveEvent,
  archiveManyEvents,
  unarchiveManyEvents,
  removeEvent,
  removeManyEvents,
  onChanged,
  onTrashedMany,
}: UseAdminEventManagementActionsParams) {
  const navigate = useNavigate();

  const archive = useEventArchiveActions({
    archiveEvent,
    unarchiveEvent,
    archiveManyEvents,
    unarchiveManyEvents,
    onChanged,
  });

  const trash = useEventTrashActions({
    removeEvent,
    removeManyEvents,
    onTrashedMany,
  });

  // Dispatch das ações do dropdown/card (view/archive/unarchive/trash)
  const handleCardAction = useCallback(
    (action: AdminEventMenuAction, { event }: AdminEventCardActionContext) => {
      const adminEvent = event as AdminEventItem;
      switch (action) {
        case "view":
          navigate(getEventEditPath(adminEvent.id));
          break;
        case "archive":
          archive.handleArchiveEvent(adminEvent);
          break;
        case "unarchive":
          archive.handleUnarchiveEvent(adminEvent);
          break;
        case "trash":
          trash.handleTrashEvent(adminEvent);
          break;
        default:
          break;
      }
    },
    [navigate, archive, trash],
  );

  return {
    handleCardAction,

    // Archive
    archivingId: archive.archivingId,
    archivingIds: archive.archivingIds,
    handleBulkArchive: archive.handleBulkArchive,
    handleBulkUnarchive: archive.handleBulkUnarchive,

    // Trash individual
    trashPanel: trash.trashPanel,
    trashingId: trash.trashingId,
    handleConfirmTrash: trash.handleConfirmTrash,

    // Trash bulk
    bulkTrashPanel: trash.bulkTrashPanel,
    trashingIds: trash.trashingIds,
    handleOpenBulkTrash: trash.handleOpenBulkTrash,
    handleConfirmBulkTrash: trash.handleConfirmBulkTrash,
  } as const;
}

export default useAdminEventManagementActions;
