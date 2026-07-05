import React from "react";
import styles from "./SectionGridItem.module.scss";
import { SectionGridItemProps } from "./types";
import clsx from "clsx";

/*
 * Filho direto do SectionGrid.
 * Controla ocupação de colunas/linhas via colSpan / colStart / rowSpan / rowStart / fullRow.
 */
const SectionGridItem: React.FC<SectionGridItemProps> = ({
  children,
  fullRow = false,
  colSpan,
  colStart,
  rowSpan,
  rowStart,
  className,
  style,
}) => {
  const gridColumn = fullRow
    ? "1 / -1"
    : colStart != null
      ? `${colStart} / span ${colSpan ?? 1}`
      : colSpan != null
        ? `span ${colSpan}`
        : undefined;

  const gridRow =
    rowStart != null
      ? `${rowStart} / span ${rowSpan ?? 1}`
      : rowSpan != null
        ? `span ${rowSpan}`
        : undefined;

  return (
    <div
      className={clsx(styles.item, className)}
      style={{ gridColumn, gridRow, ...style }}
    >
      {children}
    </div>
  );
};

export default SectionGridItem;
