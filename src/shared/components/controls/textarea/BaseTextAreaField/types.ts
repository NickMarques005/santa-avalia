import { InputFontSize } from "@/shared/types/components/input.types";
import React from "react";

export interface BaseTextAreaFieldProps extends Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  "style"
> {
  height?: string | number;
  maxHeight?: string | number;
  minHeight?: string | number;
  style?: React.CSSProperties;
  resizable?: boolean;
  fontSize?: InputFontSize;
  textareaClassName?: string;
}
