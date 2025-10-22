import { CompletedEventsFilterType, CompletedEventsSortType } from "@/shared/types/controls/filter.types";

export interface CompletedEventsControlsProps {
  sortBy: CompletedEventsSortType;
  onSortChange: (value: CompletedEventsSortType) => void;
  filterBy: CompletedEventsFilterType;
  onFilterChange: (value: CompletedEventsFilterType) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

