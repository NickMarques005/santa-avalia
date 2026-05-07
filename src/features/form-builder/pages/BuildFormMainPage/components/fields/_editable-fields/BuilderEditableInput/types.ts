
import { ValidationConfig } from "@/shared/types/components/base-fields.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface BuilderEditableInputProps {
  questionId?: string;
  placeholder?: string;
  validation?: ValidationConfig;
  onPlaceholderChange?: (value: string) => void;
  onValidationChange?: (validation: ValidationConfig) => void;
  disabled?: boolean;
  isSelected?: boolean;
  className?: string;
  theme?: FormThemeColor;
}