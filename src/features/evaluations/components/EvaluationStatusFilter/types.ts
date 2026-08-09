import { FilterOption } from "@/shared/types/components/filter.types";
import { EvaluationStatusFilterValue } from "../../types/evaluation.filter.types";

export interface EvaluationStatusFilterProps {
  options: FilterOption<EvaluationStatusFilterValue>[];
  selected: EvaluationStatusFilterValue;
  onSelect: (value: EvaluationStatusFilterValue) => void;
}