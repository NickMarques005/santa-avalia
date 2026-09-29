import type { AdminEventItem } from "@/features/events/types/event.item.types";
import type { BinEventItem } from "@/features/admin/types/adminEvent.types";

export type AdminEventCardMode = "manage" | "bin";

export type AdminEventCardEvent = AdminEventItem | BinEventItem;

export type AdminEventMenuAction =
  | "view"
  | "archive"
  | "unarchive"
  | "trash"
  | "restore"
  | "permanent_delete";

export interface AdminEventCardActionContext {
  event: AdminEventCardEvent;
}

export type AdminEventCardActionHandler = (
  action: AdminEventMenuAction,
  ctx: AdminEventCardActionContext,
) => void;
