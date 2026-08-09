import type { ReactNode } from "react";

export type TimelineDotAlign = "center" | "start";

export interface TimelineDotProps {
  children?: ReactNode;
  tone?: "neutral" | "warning" | "critical" | "info";
  size?: number;
  showLineBefore?: boolean;
  showLineAfter?: boolean;
  align?: TimelineDotAlign;
  offsetTop?: number | string;
  className?: string;
}