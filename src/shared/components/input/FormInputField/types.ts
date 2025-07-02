import { BaseInputFieldProps } from "../BaseInputField";

export interface FormInputFieldProps extends BaseInputFieldProps{
  errorMessage?: string;
  errorMessageColor?: "light" | "default" | string;
  showTitle?: boolean;
  title?: string;
  titleColor?: "default" | "light" | "dark" | "custom";
}