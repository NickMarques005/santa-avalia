import { ReactNode } from "react";
import { IconType } from "react-icons";
export interface IconWrapperProps {
  icon?: IconType;
  iconActive?: IconType;
  item?: { icon?: IconType; iconActive?: IconType };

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
