import type {
  AdminEventCardActionHandler,
  AdminEventCardEvent,
  AdminEventCardMode,
} from "../adminEventCard.types";

export interface AdminEventListCardProps {
  event: AdminEventCardEvent;
  mode: AdminEventCardMode;
  selectionMode?: boolean;
  isSelected?: boolean;
  isPending?: boolean;
  onToggleSelect?: (id: string) => void;
  onAction: AdminEventCardActionHandler;
  itemHeight?: number;
}
