import type { CategoryItem } from "@/shared/types/controls/category.types";
import type { AvailableEventCategory } from "../../hooks/useAvailableEventControls";
import { GlobalPeriodFilterValue } from "@/shared/constants/controls/filter/filterMap";
import { AvailableEventSorterValue } from "../../constants/availableEventsSorter.options";
import { EventLifecycleFilterValue } from "@/shared/types/controls/filter.types";

export interface AvailableEventsControlsProps {
  categories: CategoryItem<AvailableEventCategory>[];
  selectedCategory: AvailableEventCategory;
  setSelectedCategory: (value: AvailableEventCategory) => void;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  selectedSorter: AvailableEventSorterValue;
  setSelectedSorter: (value: AvailableEventSorterValue | undefined) => void;
  statusFilter: EventLifecycleFilterValue | undefined;
  setStatusFilter: (value: EventLifecycleFilterValue | undefined) => void;
  periodFilter: GlobalPeriodFilterValue | undefined;
  setPeriodFilter: (value: GlobalPeriodFilterValue | undefined) => void;
  updatedFilter: GlobalPeriodFilterValue | undefined;
  setUpdatedFilter: (value: GlobalPeriodFilterValue | undefined) => void;
  savedOnly: "all" | "saved";
  setSavedOnly: (value: "all" | "saved") => void;
  className?: string;
}
