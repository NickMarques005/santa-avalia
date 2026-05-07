import { BadgePosition } from "@/shared/components/primitives/badge/BadgeWrapper/types";
import { ButtonProps } from "@/shared/types/components/toggle.types";

export interface ButtonWithBadgeProps extends ButtonProps {
  badge?: number | string | React.ReactNode;
  badgePosition?: BadgePosition;
  showBadge?: boolean;
  maxBadgeCount?: number;
  badgeClassName?: string;
}