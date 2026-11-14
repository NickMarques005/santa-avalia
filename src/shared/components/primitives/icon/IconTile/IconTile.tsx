import React from "react";
import clsx from "clsx";
import styles from "./IconTile.module.scss";
import type { IconTileProps, IconTileSize } from "./types";

const SIZES: Record<IconTileSize, number> = { xs: 28, sm: 36, md: 48, lg: 60 };

// Ícone "light" num quadrado com degradê e anel interno na cor dada.
const IconTile: React.FC<IconTileProps> = ({ icon: Icon, size = "md", color, className, style }) => (
  <span
    className={clsx(styles.tile, className)}
    style={
      {
        "--icon-tile-size-prop": `${typeof size === "number" ? size : SIZES[size]}px`,
        ...(color && { "--icon-tile-color-prop": color }),
        ...style,
      } as React.CSSProperties
    }
    aria-hidden="true"
  >
    <Icon />
  </span>
);

export default IconTile;
