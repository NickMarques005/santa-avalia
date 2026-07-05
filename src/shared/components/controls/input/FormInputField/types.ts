import { BaseInputFieldProps } from "../BaseInputField";

export interface FormInputFieldProps extends BaseInputFieldProps {
  errorMessage?: string;
  errorMessageColor?: "light" | "default" | string;
  errorMessagePosition?: "right" | "left";
  showTitle?: boolean;
  title?: string;
  titleColor?: "default" | "light" | "dark" | "custom";
  theme?: "default" | "settings" | "form" | "light" | string;
  variant?: "default" | string;
  maxWidth?: string;
  wrapperClassName?: string;
  showErrorBalloon?: boolean;
  showPlaceholderLabel?: boolean;
}
