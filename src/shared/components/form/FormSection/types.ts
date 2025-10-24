import { ReactNode } from "react";

export interface FormSectionProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
  groupIcon?: React.ReactNode | string;
  groupIconSize?: number;
  groupIconColor?: string;
  hasDivider?: boolean;
  headerSmallContent?: ReactNode;
  headerClassName?: string;
  contentClassName?: string;
}
