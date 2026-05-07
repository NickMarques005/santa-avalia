import { OptionItem } from "@/shared/types/components/base-fields.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface BuilderEditableDropdownProps {
  questionId?: string;
  options: OptionItem[];
  placeholder?: string;
  onOptionsChange?: (options: OptionItem[]) => void;
  onPlaceholderChange?: (placeholder: string) => void;
  disabled?: boolean;
  isSelected?: boolean;
  className?: string;
  themeColor?: FormThemeColor;
}