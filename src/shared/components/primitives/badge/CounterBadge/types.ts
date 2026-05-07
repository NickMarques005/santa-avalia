import { BadgeSize } from "../BaseBadge/types";

export interface CounterBadgeProps {
  count: number;
  max?: number;
  className?: string;
  style?: React.CSSProperties;
  size?: BadgeSize;
}
