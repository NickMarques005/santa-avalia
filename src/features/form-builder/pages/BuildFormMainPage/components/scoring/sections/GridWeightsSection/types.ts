import { QuestionGridConfig } from "@/shared/types/features/form/form-question-config.types";
import { GridWeightConfig } from "@/shared/types/features/form/form-scoring.types";

export interface GridWeightsSectionProps {
  sectionId: string;
  questionId: string;
  grid: QuestionGridConfig;
  gridWeights?: GridWeightConfig;
  onOpenEditor: () => void;
  className?: string;
}