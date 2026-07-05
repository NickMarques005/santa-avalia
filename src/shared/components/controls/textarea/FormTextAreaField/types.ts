import { BaseTextAreaFieldProps } from "../BaseTextAreaField/types";

export interface FormTextAreaFieldProps extends BaseTextAreaFieldProps {
  id?: string;
  label?: string;
  showTitle?: boolean;
  titleColor?: "default" | "light" | "dark" | "custom";
  errorMessage?: string;
  errorMessageColor?: "default" | "light" | string;
  theme?: "default" | "settings" | "form" | "admin" | "light" | string;
  variant?: "default" | string;
  height?: string | number;
  maxHeight?: string | number;
  minHeight?: string | number;
  showCharCount?: boolean;
}
