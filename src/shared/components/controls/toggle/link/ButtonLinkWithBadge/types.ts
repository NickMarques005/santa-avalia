import { BadgePosition } from "@/shared/components/primitives/badge/BadgeWrapper/types";
import { ButtonLinkProps } from "@/shared/types/components/toggle.types";

export type ButtonLinkWithBadgeProps = ButtonLinkProps & {
  badge?: number | string | React.ReactNode;
  badgePosition?: BadgePosition;
  showBadge?: boolean;
  maxBadgeCount?: number;
  badgeClassName?: string;
};
