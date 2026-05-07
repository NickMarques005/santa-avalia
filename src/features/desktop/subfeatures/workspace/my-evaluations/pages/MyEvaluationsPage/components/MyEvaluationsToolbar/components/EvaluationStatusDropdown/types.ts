import { EvaluationStatusDropdownOption } from "@/shared/constants/options/dropdown/evaluation/evaluationStatusDropdown.options";

export interface EvaluationStatusDropdownProps {
  selected: EvaluationStatusDropdownOption;
  onChange: (value: EvaluationStatusDropdownOption) => void;
}