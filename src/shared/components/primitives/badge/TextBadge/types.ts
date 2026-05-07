import { BadgeSize } from "../BaseBadge/types";

export interface TextBadgeProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  size?: BadgeSize;
}