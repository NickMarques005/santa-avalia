import { NextEventsFilterType, NextEventsSortType } from "@/shared/types/controls/filter.types";

export interface NextEventsControlsProps {
  sortBy: NextEventsSortType;
  onSortChange: (value: NextEventsSortType) => void;
  filterBy: NextEventsFilterType;
  onFilterChange: (value: NextEventsFilterType) => void;
}