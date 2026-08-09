import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface BuilderEditableTimeProps {
  placeholder?: string;
  onPlaceholderChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
  theme?: FormThemeColor;
}
