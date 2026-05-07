import { EventSortType, EventStatusFilter } from "@/shared/types/features/event/event-controls.types";

export interface AllEventsControlsProps {
  statusFilter: EventStatusFilter;
  onStatusChange: (value: EventStatusFilter) => void;
  sortBy: EventSortType;
  onSortChange: (value: EventSortType) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}