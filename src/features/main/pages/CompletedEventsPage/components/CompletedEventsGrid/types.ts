import type { AcademicEvent } from "@/shared/types/features/event/event.types";

export interface CompletedEventsGridProps {
  events: AcademicEvent[];
  isLoading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
}