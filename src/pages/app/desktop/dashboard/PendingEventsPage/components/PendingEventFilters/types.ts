import { FilterOption } from "@/types/components/filter";

export interface PendingEventFiltersProps {
  defaultValue?: FilterOption["value"];
  onChange?: (value: FilterOption["value"]) => void;
}
