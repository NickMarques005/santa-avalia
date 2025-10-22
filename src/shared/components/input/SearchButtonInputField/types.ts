import { InputSize, InputVariant, SearchInputFieldProps } from "@/shared/types/components/input.types";
import { InputHTMLAttributes } from "react";

export type SearchButtonInputFieldProps = {
  onSearch?: () => void;
  buttonLabel?: string;
  buttonIconName?: string;
  buttonAriaLabel?: string;
  buttonType?: "button" | "submit";
  disabled?: boolean;
  variant?: InputVariant;
  inputSize?: InputSize;
  className?: string;
} & SearchInputFieldProps & Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value">;