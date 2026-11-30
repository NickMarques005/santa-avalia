import { FormQuestion } from "@/shared/types/form/form-content.types";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface BuilderQuestionFieldWrapperProps {
  sectionId: string;
  config: FormQuestion;
  isRequired: boolean;
  isSelected: boolean;
  children: React.ReactNode;
  maxContainerWidth?: number;
  className?: string;
  themeColor?: FormThemeColor;
  preview?: boolean;
}
