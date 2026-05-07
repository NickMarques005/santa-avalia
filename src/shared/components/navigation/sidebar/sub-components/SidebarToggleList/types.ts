import { CSSProperties, ReactNode } from "react";

export interface SidebarToggleListProps {
  collapsed?: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  role?: string;
  "aria-label"?: string;
}