import { OptionItem } from "@/shared/types/components/base-fields.types";
import { QuestionOptionsConfig } from "@/features/form/types/form-question-config.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface BuilderEditableDropdownProps {
  questionId?: string;
  options: OptionItem[];
  placeholder?: string;
  onOptionsChange?: (options: OptionItem[]) => void;
  optionsConfig?: QuestionOptionsConfig;
  onOptionsConfigChange?: (optionsConfig: QuestionOptionsConfig) => void;
  onPlaceholderChange?: (placeholder: string) => void;
  disabled?: boolean;
  isSelected?: boolean;
  className?: string;
  themeColor?: FormThemeColor;
}