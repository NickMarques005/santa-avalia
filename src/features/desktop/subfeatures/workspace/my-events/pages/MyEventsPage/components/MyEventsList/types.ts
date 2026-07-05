import { MyEventItem } from "@/shared/types/features/event/event.item.types";

export interface MyEventsListProps {
  events: MyEventItem[];
  itemHeight?: number;
  initialLoading?: boolean;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  onLoadMore?: () => void;
  isFilterActive?: boolean;
  onSelectEvent?: (event: MyEventItem) => void;
}