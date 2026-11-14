import type { CSSProperties } from "react";
import type { IconType } from "react-icons";

export type IconTileSize = "xs" | "sm" | "md" | "lg";

export interface IconTileProps {
  icon: IconType;
  // Preset ou lado em px; raio, anel interno e ícone escalam junto.
  size?: IconTileSize | number;
  // Qualquer cor CSS, inclusive `var(--x, fallback)`.
  color?: string;
  className?: string;
  style?: CSSProperties;
}
