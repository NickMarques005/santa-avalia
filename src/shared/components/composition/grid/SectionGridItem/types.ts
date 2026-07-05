import { CSSProperties, ReactNode } from "react";

export interface SectionGridItemProps {
  children: ReactNode;
  fullRow?: boolean;
  colSpan?: number;
  colStart?: number;
  rowSpan?: number;
  rowStart?: number;
  className?: string;
  style?: CSSProperties;
}