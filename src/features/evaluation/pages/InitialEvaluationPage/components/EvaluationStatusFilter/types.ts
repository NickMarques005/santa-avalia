import { FilterOption } from "@/shared/types/components/filter.types";

export interface EvaluationStatusFilterProps {
  options: FilterOption[];
  selected: string;
  onSelect: (value: string) => void;
}