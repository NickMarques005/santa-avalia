import { PublicEventItem } from "@/shared/types/features/event/event.item.types";

export interface AllEventsGridProps {
  events: PublicEventItem[];
  isLoading?: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isSearchActive?: boolean;
}