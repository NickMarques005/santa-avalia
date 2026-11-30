
import { TextValidationConfig } from "@/features/form/types/form-question-config.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface BuilderEditableTextareaProps {
  questionId?: string;
  placeholder?: string;
  validation?: TextValidationConfig;
  onPlaceholderChange?: (value: string) => void;
  onValidationChange?: (validation: TextValidationConfig) => void;
  disabled?: boolean;
  isSelected?: boolean;
  className?: string;
  themeColor?: FormThemeColor;
}