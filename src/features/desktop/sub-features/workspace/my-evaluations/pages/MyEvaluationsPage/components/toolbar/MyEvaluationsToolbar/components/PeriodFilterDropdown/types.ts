import { PeriodFilterValue } from "@/shared/constants/options/filter/evaluation/EvaluationPeriodFilter.options";

export interface PeriodFilterDropdownProps {
  selectedPeriod: PeriodFilterValue;
  onChange: (period: PeriodFilterValue) => void;
}