import { QuestionGridConfig } from "@/features/form/types/form-question-config.types";
import { GridWeightConfig } from "@/features/form/types/form-scoring.types";

export interface GridWeightsSectionProps {
  sectionId: string;
  questionId: string;
  grid: QuestionGridConfig;
  gridWeights?: GridWeightConfig;
  onOpenEditor: () => void;
  className?: string;
}