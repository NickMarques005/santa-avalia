import { ReactNode } from "react";

export interface IconWrapperProps {
  icon?: string;
  iconActive?: string;
  item?: { icon?: string; iconActive?: string } | null;

  // estado visual
  isActive?: boolean;
  color?: string;
  activeColor?: string;
  size?: number;

  // badge
  badge?: ReactNode;

  className?: string;
  "aria-label"?: string;
}