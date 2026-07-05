
import { ReactNode } from "react";

export interface SkeletonCardListProps {
  items?: number;
  cardHeight?: string;
  rows?: number;
  rowSpacing?: string | number;
  gap?: string | number;
  // SkeletonComponent removido — use SkeletonRenderer para customização
  SkeletonRenderer?: ReactNode | ((index: number) => ReactNode);
  cardClassName?: string;
  listClassName?: string;
}