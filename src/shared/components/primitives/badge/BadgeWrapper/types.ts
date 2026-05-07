export type BadgePosition = "top-left" | "top-right" | "bottom-left" | "bottom-right";

export interface BadgeWrapperProps {
  children: React.ReactNode;
  badge?: number | string | React.ReactNode;
  position?: BadgePosition;
  showBadge?: boolean;
  maxCount?: number;
  className?: string;
  badgeClassName?: string;
}