export type SizeKey = "xs" | "sm" | "md" | "lg";

export interface LineSpec {
  width?: string | number;
  height?: string | number;
}

export interface SkeletonHorizontalProps {
  minHeight?: string | number;
  size?: SizeKey | number;
  avatarShape?: "circle" | "rounded" | "square";
  avatarBorderRadius?: string | number;
  lines?: LineSpec[];
  showSideAction?: boolean;
  sideActionSize?: string | number;
  className?: string;
}