import { AcademicEvent } from "@/shared/types/features/event/event.types";

export interface MyEventsGridProps {
  events: AcademicEvent[];
  // virtualized/grid controls
  itemMinWidth?: number;
  gap?: number;
  initialLoading?: boolean;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  loadMore?: () => void;
  isFilterActive?: boolean;
  onSelectEvent: (event: AcademicEvent) => void;
}
