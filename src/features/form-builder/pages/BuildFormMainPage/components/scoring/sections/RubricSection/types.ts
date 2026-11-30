import { RubricLevel } from "@/shared/types/form/form-scoring.types";

export interface RubricSectionProps {
  sectionId: string;
  questionId: string;
  hasRubric: boolean;
  rubricLevels: RubricLevel[];
  onOpenEditor: () => void;
  className?: string;
}