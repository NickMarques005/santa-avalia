// types.ts
import type { ReactNode } from "react";
import { IconType } from "react-icons";

export interface InfoRowProps {
  title: string;
  subtitle?: string;
  icon?: IconType;
  iconSize?: number;
  iconContainer?: boolean;
  iconVariant?: "default" | "wine" | "success" | "muted";
  rowContent?: ReactNode;
  className?: string;
  ariaLabel?: string;
  compact?: boolean;
}