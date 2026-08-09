import { AcademicEvent } from "@/features/events/types/event.types";

export interface NextEventsListProps {
  events: AcademicEvent[];
  isLoading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
}