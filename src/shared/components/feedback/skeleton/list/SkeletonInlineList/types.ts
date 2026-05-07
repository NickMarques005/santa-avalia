import { ComponentType } from "react";

export interface SkeletonInlineListProps {
  items?: number;
  width?: string;
  height?: string;
  SkeletonComponent?: ComponentType<any>;
}