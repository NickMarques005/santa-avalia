import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface BuilderEditableNumberProps {
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  onPlaceholderChange?: (value: string) => void;
  onMinChange?: (value?: number) => void;
  onMaxChange?: (value?: number) => void;
  onStepChange?: (value?: number) => void;
  disabled?: boolean;
  className?: string;
  themeColor?: FormThemeColor;
}