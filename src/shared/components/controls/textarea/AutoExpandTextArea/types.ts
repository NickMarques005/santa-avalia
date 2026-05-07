// AutoExpandTextarea.types.ts
import React from "react";

export interface AutoExpandTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  onValueChange: (value: string) => void;
  onBlur?: () => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  fontSize?: number | string;
  fontWeight?: number | string;
  fontFamily?: string;
  lineHeight?: number | string;
  color?: string;

  autoFocus?: boolean;
  minRows?: number;
  maxRows?: number;

  disabled?: boolean;
  readOnly?: boolean;
}
