import type { ReactNode } from "react";

export interface ProgressRingProps {
  // 0-100
  value: number;
  children?: ReactNode;
  ariaLabel?: string;
}
