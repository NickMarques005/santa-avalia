import { InputHTMLAttributes } from "react";

export type InputFontSize = "xs" | "sm" | "md" | "lg" | "xl";

export type InputVariant = "default" | "outlined" | "filled";

export type SearchInputFieldProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  iconSize?: number;
  iconColor?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value">;
