import { InputFontSize, InputVariant, SearchInputFieldProps } from "@/shared/types/components/input.types";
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
  inputSize?: InputFontSize;
  className?: string;
  buttonClassName?: string;
} & SearchInputFieldProps & Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value">;