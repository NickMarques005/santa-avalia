import { InputHTMLAttributes } from "react";

export type InputSize = "xs" | "sm" | "md" | "lg";

export type InputVariant = "default" | "outlined" | "filled";

export type SearchInputFieldProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  iconSize?: number;
  iconColor?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value">;