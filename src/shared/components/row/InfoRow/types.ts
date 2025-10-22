// types.ts
import type { ReactNode } from "react";

export interface InfoRowProps {
  title: string;
  subtitle?: string;
  icon?: string | ReactNode;
  iconSize?: number;
  iconContainer?: boolean;
  iconVariant?: "default" | "wine" | "success" | "muted";
  rowContent?: ReactNode;
  className?: string;
  ariaLabel?: string;
  compact?: boolean;
}