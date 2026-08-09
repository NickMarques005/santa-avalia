import { ReactNode } from "react";
import { IconType } from "react-icons";

export interface ContentSectionProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
  groupIcon?: IconType;
  groupIconSize?: number;
  groupIconColor?: string;
  showIconWrapper?: boolean;
  hasDivider?: boolean;
  headerSmallContent?: ReactNode;
  headerClassName?: string;
  contentClassName?: string;
  compact?: boolean;
}
