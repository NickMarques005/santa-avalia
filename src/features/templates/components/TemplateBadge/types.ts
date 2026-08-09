import type { IconType } from "react-icons";

export type TemplateBadgeSize = "xs" | "sm" | "md" | "lg";
export type TemplateBadgeVariant = "solid" | "gradient";

export interface TemplateBadgeProps {
  icon?: IconType;
  size?: TemplateBadgeSize;
  variant?: TemplateBadgeVariant;
  floating?: boolean;
  className?: string;
}
