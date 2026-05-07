export type SkeletonVariant = "shimmer" | "pulse";

export type BaseSkeletonContainerProps = {
  loading: boolean;
  variant?: SkeletonVariant;
  opacity?: number; // 0..1
  borderRadius?: string | number;
  className?: string;
  style?: React.CSSProperties;
  display?: "block" | "inline-block" | "flex" | "inline-flex";
  children?: React.ReactNode;
  padding?: string;
  measure?: boolean;
};