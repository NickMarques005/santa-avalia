import { InputSize, InputVariant, SearchInputFieldProps } from "@/shared/types/components/input.types";
import { InputHTMLAttributes } from "react";
import { IconType } from "react-icons";

export type SearchButtonInputFieldProps = {
  onSearch?: () => void;
  onClear?: () => void;
  buttonLabel?: string;
  buttonIcon?: IconType;
  buttonAriaLabel?: string;
  buttonType?: "button" | "submit";
  disabled?: boolean;
  variant?: InputVariant;
  inputSize?: InputSize;
  className?: string;
} & SearchInputFieldProps & Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value">;