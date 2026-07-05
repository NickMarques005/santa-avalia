import { CSSProperties, ReactNode } from "react";

export type SectionGridGap = "sm" | "md" | "lg";

export interface SectionGridProps {
  children: ReactNode;
  columns?: string;
  gap?: SectionGridGap;
  alignItems?: CSSProperties["alignItems"];
  className?: string;
  style?: CSSProperties;
  fullHeight?: boolean;
}
