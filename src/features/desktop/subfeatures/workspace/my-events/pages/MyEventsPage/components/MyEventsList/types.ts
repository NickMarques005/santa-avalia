import { AcademicEvent } from "@/shared/types/features/event/event.types";

export interface MyEventsListProps {
  events: AcademicEvent[];
  itemHeight?: number;
  initialLoading?: boolean;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  onLoadMore?: () => void;
  isFilterActive?: boolean;
  onSelectEvent: (event: AcademicEvent) => void;
}
