import { FilterOption } from "@/shared/types/components/filter.types";

export interface FormTypeFilterProps {
  options: FilterOption[];
  selected: string;
  onSelect: (value: string) => void;
}