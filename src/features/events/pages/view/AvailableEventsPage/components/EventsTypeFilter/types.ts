import { CategoryItem } from "@/shared/types/controls/category.types";
import { AvailableEventCategory } from "../../hooks/useAvailableEventsFilters";

export interface EventsTypeFilterProps {
  categories: CategoryItem<AvailableEventCategory>[];
  selected: AvailableEventCategory;
  onSelect: (value: AvailableEventCategory) => void;
  className?: string;
}
