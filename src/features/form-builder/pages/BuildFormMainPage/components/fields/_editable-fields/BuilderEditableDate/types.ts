import { FormThemeColor } from "@/features/form/types/form-theme.types";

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