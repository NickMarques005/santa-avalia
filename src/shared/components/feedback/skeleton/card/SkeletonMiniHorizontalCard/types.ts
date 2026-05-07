export type SizeLike = string | number;

export interface LineSpec {
  width?: SizeLike;
  height?: SizeLike;
}

export interface SkeletonMiniHorizontalCardProps {
  minHeight?: SizeLike;
  avatarSize?: number;
  avatarShape?: "circle" | "rounded" | "square";
  avatarBorderRadius?: string | number;
  lines?: LineSpec[];
  showSideAction?: boolean;
  sideActionSize?: SizeLike;
  className?: string;
}