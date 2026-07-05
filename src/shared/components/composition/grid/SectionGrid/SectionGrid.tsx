import React from "react";
import styles from "./SectionGrid.module.scss";
import { SectionGridProps } from "./types";
import clsx from "clsx";

/*
 * Grid macro para pages que contém seções.
 * - columns omitido - className controla grid-template-columns (sem !important nos overrides responsivos)
 * - columns fornecido - aplicado como inline style (override via className requer !important)
 */
const SectionGrid: React.FC<SectionGridProps> = ({
  children,
  columns,
  gap = "md",
  fullHeight = true,
  alignItems,
  className,
  style,
}) => (
  <div
    className={clsx(styles.grid, styles[`gap-${gap}`], className)}
    style={{
      ...(columns !== undefined && { gridTemplateColumns: columns }),
      ...(alignItems !== undefined && { alignItems }),
      ...(fullHeight == true && { height: "100%" }),
      ...style,
    }}
  >
    {children}
  </div>
);

export default SectionGrid;
