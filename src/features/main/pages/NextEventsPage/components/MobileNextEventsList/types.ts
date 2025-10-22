import { AcademicEvent } from "@/shared/types/features/event/event.types";

export interface NextEventsListProps {
  events: AcademicEvent[];
  isLoading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
}