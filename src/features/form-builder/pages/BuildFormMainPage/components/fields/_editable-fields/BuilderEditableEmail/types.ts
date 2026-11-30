import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface BuilderEditableEmailProps {
  placeholder?: string;
  onPlaceholderChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
  themeColor?: FormThemeColor;
}