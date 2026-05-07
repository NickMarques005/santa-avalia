import { BadgePosition } from "@/shared/components/primitives/badge/BadgeWrapper/types";
import { IconToggleButtonProps } from "../IconToggleButton/types";
 
export interface IconToggleButtonWithBadgeProps extends IconToggleButtonProps {
  badge?: number | string | React.ReactNode;
  badgePosition?: BadgePosition;
  showBadge?: boolean;
  maxBadgeCount?: number;
  badgeClassName?: string;
}