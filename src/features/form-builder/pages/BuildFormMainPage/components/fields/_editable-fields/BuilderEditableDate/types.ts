import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface BuilderEditableDateProps {
  questionId?: string;
  placeholder?: string;
  onPlaceholderChange?: (value: string) => void;
  disabled?: boolean;
  isSelected?: boolean;
  className?: string;
  theme?: FormThemeColor;
  includeYear?: boolean;
  includeTime?: boolean;
}