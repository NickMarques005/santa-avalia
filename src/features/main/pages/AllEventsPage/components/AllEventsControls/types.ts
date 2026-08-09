import { EventSortType, PublicEventStatusFilter } from "@/features/events/types/event-controls.types";

export interface AllEventsControlsProps {
  statusFilter: PublicEventStatusFilter;
  onStatusChange: (value: PublicEventStatusFilter) => void;
  sortBy: EventSortType;
  onSortChange: (value: EventSortType) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}