import type { ReactNode } from "react";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import type {
  AdminEventCardActionHandler,
  AdminEventCardEvent,
  AdminEventCardMode,
} from "../_cards/adminEventCard.types";

export interface AdminEventsViewRendererProps {
  viewMode: RenderViewType;
  mode: AdminEventCardMode;
  events: AdminEventCardEvent[];
  isLoading?: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  selectionMode?: boolean;
  selectedIds?: Set<string>;
  pendingIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onAction: AdminEventCardActionHandler;
  emptyComponent?: ReactNode;
}
