import { EvaluationStatus } from "@/shared/types/features/evaluation/evaluation.types";

export type EvaluationStatusDropdownOption = EvaluationStatus | "all";

export interface EvaluationStatusDropdownProps {
  selected: EvaluationStatusDropdownOption;
  onChange: (value: EvaluationStatusDropdownOption) => void;
}