import { ReactNode } from "react";
import { EventCompactItem } from "@/features/events/types/event-compact-item.types";

export interface EventCompactPillsListProps {
  events: EventCompactItem[];
  selectionMode?: boolean;
  selectedMap?: Record<string, boolean>;
  onToggleSelect?: (id: string) => void;
  initialLoading?: boolean;
  reloadLoading?: boolean;
  loadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  emptyComponent?: ReactNode;
}
