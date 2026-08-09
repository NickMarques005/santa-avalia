import { BaseInputFieldProps } from "../BaseInputField";
import { DefaultRadius } from "@/shared/types/ui/radius.types";

export interface FormInputFieldProps extends BaseInputFieldProps {
  errorMessage?: string;
  errorMessageColor?: "light" | "default" | string;
  errorMessagePosition?: "right" | "left";
  showTitle?: boolean;
  title?: string;
  titleColor?: "default" | "light" | "dark" | "custom";
  theme?: "default" | "settings" | "form" | "light" | string;
  variant?: "default" | string;
  radius?: DefaultRadius;
  maxWidth?: string;
  wrapperClassName?: string;
  showErrorBalloon?: boolean;
  showPlaceholderLabel?: boolean;
  required?: boolean;
  requiredColor?: string;
}
