import { FormThemeColor } from "@/shared/types/form/form-theme.types";
import { FormQuestionType } from "@/shared/types/form/form-question-config.types";

export interface QuestionWeightFooterProps {
  sectionId: string;
  questionId: string;
  questionType: FormQuestionType;
  themeColor?: FormThemeColor;
  className?: string;
}