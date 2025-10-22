import React from "react";

export interface BaseTextAreaFieldProps {
  id?: string;
  value?: string;
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement> | string) => void;
  onBlur?: (e?: React.FocusEvent<HTMLTextAreaElement>) => void;
  disabled?: boolean;
  rows?: number;
  maxLength?: number;
  className?: string;
  style?: React.CSSProperties;
  height?: string | number;
}