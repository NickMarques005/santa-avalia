import type { ReactNode } from "react";

export interface BasePillCardProps {
  label: string;
  icon?: ReactNode;
  background?: string;
  color?: string;
  onCancel?: () => void;
  className?: string;
}