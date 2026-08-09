import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface BuilderEditableEmailProps {
  placeholder?: string;
  onPlaceholderChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
  themeColor?: FormThemeColor;
}