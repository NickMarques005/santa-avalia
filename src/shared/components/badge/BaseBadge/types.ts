export type BadgeSize = "sm" | "md" | "lg";

export interface BaseBadgeProps {
  content?: string | number;
  max?: number;
  className?: string;
  style?: React.CSSProperties;
  variant?: "dot" | "text" | "counter";
  size?: BadgeSize;
}