import { OptionItem } from "@/shared/types/components/base-fields.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface BuilderEditableOptionsProps {
  questionId?: string;
  options: OptionItem[];
  onOptionsChange?: (options: OptionItem[]) => void;
  type: "checkbox" | "radio" | "none";
  disabled?: boolean;
  isSelected?: boolean;
  className?: string;
  themeColor?: FormThemeColor;
}