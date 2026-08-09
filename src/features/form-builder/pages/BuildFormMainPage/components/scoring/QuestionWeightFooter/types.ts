import { FormThemeColor } from "@/features/form/types/form-theme.types";
import { FormQuestionType } from "@/features/form/types/form-question-config.types";

export interface QuestionWeightFooterProps {
  sectionId: string;
  questionId: string;
  questionType: FormQuestionType;
  themeColor?: FormThemeColor;
  className?: string;
}