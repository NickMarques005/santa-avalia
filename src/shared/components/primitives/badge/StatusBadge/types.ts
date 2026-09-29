export type StatusBadgeTone = "success" | "danger" | "neutral";

export type StatusBadgeSize = "sm" | "md";

export interface StatusBadgeProps {
  label: string;
  tone?: StatusBadgeTone;
  size?: StatusBadgeSize;
  className?: string;
}
