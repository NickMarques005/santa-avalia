import { FormQuestion } from "@/features/form/types/form-content.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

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
