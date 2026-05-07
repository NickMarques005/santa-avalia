import { FormQuestion } from "@/shared/types/features/form/form-content.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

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
