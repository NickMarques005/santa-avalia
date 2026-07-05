import { MyEventItem } from "@/shared/types/features/event/event.item.types";

export interface MyEventsAwaitingDateGridProps {
  events: MyEventItem[];
  isLoading?: boolean;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}
