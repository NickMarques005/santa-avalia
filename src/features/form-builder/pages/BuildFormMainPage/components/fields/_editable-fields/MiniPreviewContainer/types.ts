import { ReactNode } from "react";
import { IconType } from "react-icons";

export interface MiniPreviewContainerProps {
  children: ReactNode;
  defaultExpanded?: boolean;
  title?: string;
  icon?: IconType;
  iconCollapsed?: IconType;
  className?: string;
}