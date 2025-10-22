import { FilterOption } from "@/shared/types/components/filter.types";
export type ControlValueSetter<T> = (value: T) => void;

export interface EvaluationControls {
  sortValue?: string;
  periodValue?: string;
  search?: string;
  setSortValue?: ControlValueSetter<string>;
  setPeriodValue?: ControlValueSetter<string>;
  setSearch?: ControlValueSetter<string>;
  onSearch?: (term?: string) => void;
}

export interface InitialEvaluationControlsProps {
  filterOptions: FilterOption[];
  selectedFilter: string;
  setSelectedFilter: React.Dispatch<React.SetStateAction<string>>;
  className?: string;
  controls?: EvaluationControls;
}