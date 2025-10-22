import { CSSProperties } from "react";

export type IconVariantMap = "outline" | "solid"; // extensível

export interface BaseIconProps {
  name: string;
  variant?: IconVariantMap;
  size?: number;
  color?: string;
  hoverColor?: string;
  hasHover?: boolean;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  title?: string;
  [key: string]: any;
}