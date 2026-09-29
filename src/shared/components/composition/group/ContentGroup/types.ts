import { ReactNode } from "react";
import { IconType } from "react-icons";

export interface ContentGroupProps {
  label?: string;
  htmlFor?: string;
  title?: string;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
  groupIcon?: ReactNode | IconType;
  groupIconSize?: number;
  hasDivider?: boolean;
  smallContent?: ReactNode;
  titleContent?: ReactNode;
}
