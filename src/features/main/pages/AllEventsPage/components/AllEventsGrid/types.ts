import { PublicEventItem } from "@/features/events/types/event.item.types";

export interface AllEventsGridProps {
  events: PublicEventItem[];
  isLoading?: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isSearchActive?: boolean;
}