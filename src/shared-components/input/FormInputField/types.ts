import { BaseInputFieldProps } from "../BaseInputField";

export interface FormInputFieldProps extends BaseInputFieldProps{
  errorMessage?: string;
  errorMessageColor?: "light" | "default" | string;
}