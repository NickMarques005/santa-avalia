export type UnsavedBadgeVariant = "warning" | "info" | "danger" | "success";

export interface UnsavedBadgeProps {
  label?: string;
  variant?: UnsavedBadgeVariant;
  className?: string;
  showDot?: boolean;
}