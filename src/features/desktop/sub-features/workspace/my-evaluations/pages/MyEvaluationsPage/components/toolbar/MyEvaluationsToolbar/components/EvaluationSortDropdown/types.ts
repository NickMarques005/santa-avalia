import { EvaluationSortValue } from "@/shared/constants/options/dropdown/evaluation/myEvaluationSorterDropdown.options";

export interface EvaluationSortDropdownProps {
  selected: EvaluationSortValue;
  onChange: (value: EvaluationSortValue) => void;
}