import { FilterOption } from "@/shared/types/components/filter.types";

export interface PendingEventFiltersProps {
  defaultValue?: FilterOption["value"];
  onChange?: (value: FilterOption["value"]) => void;
}
