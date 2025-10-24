import React from "react";

export type FormWrapperVariant =
  | "elevated"
  | "outlined"
  | "filled"
  | "ghost"
  | "flat";


export interface FormCustomWrapperProps {
  children: React.ReactNode;
  variant?: FormWrapperVariant;
  padding?: string;
  className?: string;
  hoverable?: boolean;
  clickable?: boolean;
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
  id?: string;
  role?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  style?: React.CSSProperties;
  fullHeight?: boolean;
  "data-testid"?: string;
}