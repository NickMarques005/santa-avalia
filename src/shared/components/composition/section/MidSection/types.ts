import { ReactNode } from "react";

export interface MidSectionProps {
  title?: string;
  description?: string;
  titleContainer?: ReactNode;
  rightContent?: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  headerClassName?: string;
  variant?: "default" | "compact";
}