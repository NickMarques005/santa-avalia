import { OptionItem } from "@/shared/types/components/base-fields.types";
import { QuestionOptionsConfig } from "@/shared/types/form/form-question-config.types";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface BuilderEditableOptionsProps {
  questionId?: string;
  options: OptionItem[];
  onOptionsChange?: (options: OptionItem[]) => void;
  optionsConfig?: QuestionOptionsConfig;
  onOptionsConfigChange?: (optionsConfig: QuestionOptionsConfig) => void;
  type: "checkbox" | "radio" | "none";
  disabled?: boolean;
  isSelected?: boolean;
  className?: string;
  themeColor?: FormThemeColor;
}