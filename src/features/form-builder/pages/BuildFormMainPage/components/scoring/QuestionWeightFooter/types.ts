import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";

export interface QuestionWeightFooterProps {
  sectionId: string;
  questionId: string;
  questionType: FormQuestionType;
  themeColor?: FormThemeColor;
  className?: string;
}