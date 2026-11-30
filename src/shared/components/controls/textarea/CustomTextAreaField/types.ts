
import React from "react";
import { IconType } from "react-icons";

export interface CustomTextAreaFieldProps {
  // Textarea props
  id?: string;
  value?: string;
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur?: (e?: React.FocusEvent<HTMLTextAreaElement>) => void;
  disabled?: boolean;
  rows?: number;
  maxLength?: number;

  // Label props
  label?: string;
  labelIcon?: IconType;
  labelIconSize?: number;
  required?: boolean;

  // Footer props
  showCharCount?: boolean;
  errorMessage?: string;
  errorIcon?: IconType;
  errorIconSize?: number;

  // Style props (classNames)
  containerClassName?: string;
  labelClassName?: string;
  requiredClassName?: string;
  textareaClassName?: string;
  footerClassName?: string;
  charCountClassName?: string;
  errorClassName?: string;

  // Layout
  height?: string | number;
  maxHeight?: string | number;
  fullHeight?: boolean;
  resizable?: boolean;
}