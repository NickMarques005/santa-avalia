import { ReactNode } from "react";

export interface ContentGroupProps {
  label?: string;
  htmlFor?: string;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
  groupIcon?: React.ReactNode | string;
  groupIconSize?: number;
  hasDivider?: boolean;
  smallContent?: ReactNode;
  titleContent?: ReactNode;
}