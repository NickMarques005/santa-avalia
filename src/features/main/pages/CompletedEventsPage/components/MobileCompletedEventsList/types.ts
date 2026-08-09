import type { AcademicEvent } from "@/features/events/types/event.types";

export interface CompletedEventsListProps {
  events: AcademicEvent[];
  isLoading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
}