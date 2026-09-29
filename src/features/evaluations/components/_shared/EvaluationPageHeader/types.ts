import { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";

export interface EvaluationPageHeaderProps {
  breadcrumbLabel: string;
  pageTitle: string;
  status: EvaluationStatus;
  onBack: () => void;
  bundle: EvaluationDetailBundle;
  showTimer?: boolean;
}
