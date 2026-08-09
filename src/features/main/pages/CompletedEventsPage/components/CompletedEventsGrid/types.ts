import type { AcademicEvent } from "@/features/events/types/event.types";

export interface CompletedEventsGridProps {
  events: AcademicEvent[];
  isLoading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
}