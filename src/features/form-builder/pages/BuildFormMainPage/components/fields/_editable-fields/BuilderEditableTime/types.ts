import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface BuilderEditableTimeProps {
  placeholder?: string;
  onPlaceholderChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
  theme?: FormThemeColor;
}
