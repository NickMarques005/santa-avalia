import { CSSProperties, ReactNode } from "react";

export interface FormRowProps {
  children?: ReactNode;
  className?: string;
  gap?: string;
  cols?: number;
  minChildWidth?: string;
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "space-between" | "stretch";
  style?: CSSProperties;
  [key: string]: any;
}