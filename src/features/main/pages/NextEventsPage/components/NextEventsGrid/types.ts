import { AcademicEvent } from "@/shared/types/features/event/event.types";

export interface NextEventsGridProps {
  events: AcademicEvent[];
  isLoading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
}