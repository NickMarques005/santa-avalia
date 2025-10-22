import { AcademicEvent } from "@/shared/types/features/event/event.types";

export interface AvailableEventsListProps {
  events: AcademicEvent[];
  isLoading?: boolean;
  onSelectEvent?: (ev: AcademicEvent) => void;
  isFilterActive?: boolean;
  hasMore?: boolean;
  loadMore?: () => void;
}