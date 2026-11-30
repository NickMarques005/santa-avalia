import { QuestionGridConfig } from "@/shared/types/form/form-question-config.types";
import { GridWeightConfig } from "@/shared/types/form/form-scoring.types";

export interface GridWeightsSectionProps {
  sectionId: string;
  questionId: string;
  grid: QuestionGridConfig;
  gridWeights?: GridWeightConfig;
  onOpenEditor: () => void;
  className?: string;
}