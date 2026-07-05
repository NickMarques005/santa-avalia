import type { FilterOption } from "@/shared/types/components/filter.types";

export interface UnderlineFilterGroupProps<T extends string = string> {
  options: FilterOption<T>[];
  selected: T;
  onChange: (value: T) => void;
  showCount?: boolean;
}
