import { GridConfig } from "@/shared/types/components/base-fields.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface BuilderEditableOptionGridProps {
  questionId?: string;
  grid: GridConfig;
  type?: "radio" | "checkbox";
  onGridChange?: (grid: GridConfig) => void;
  disabled?: boolean;
  isSelected?: boolean;
  className?: string;
  themeColor?: FormThemeColor;
}

export interface GridRowItem {
  id: string;
  label: string;
}