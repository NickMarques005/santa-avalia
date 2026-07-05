import { MyEventItem } from "@/shared/types/features/event/event.item.types";

export interface MyEventsGridProps {
  events: MyEventItem[];
  itemMinWidth?: number;
  gap?: number;
  initialLoading?: boolean;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  loadMore?: () => void;
  isFilterActive?: boolean;
  onSelectEvent?: (event: MyEventItem) => void;
}
