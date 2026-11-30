import React, { FC, useEffect, useRef, useState } from "react";
import styles from "./SkeletonCardGrid.module.scss";
import SkeletonBox from "../../box/SkeletonBox";
import { cappedGridColumns } from "@/shared/utils/ui/size/cappedGridColumns";

interface SkeletonCardGridProps {
  items?: number;
  cardHeight?: string | number;
  cardMinWidth?: number;
  gridGap?: number;
  /** Limita o número de colunas, espelhando o `maxColumns` de BaseGrid */
  maxColumns?: number;
  /** Componente custom para cada célula */
  SkeletonRenderer?: React.ReactNode | ((index: number) => React.ReactNode);
  gridClassName?: string;
  cardClassName?: string;
}

const toPx = (v?: string | number) =>
  v == null ? undefined : typeof v === "number" ? `${v}px` : v;

const SkeletonCardGrid: FC<SkeletonCardGridProps> = ({
  items = 4,
  cardHeight = "180px",
  cardMinWidth = 250,
  gridGap = 16,
  maxColumns,
  SkeletonRenderer,
  gridClassName,
  cardClassName,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [columns, setColumns] = useState(1);

  useEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      const cols = Math.max(1, Math.floor((w + gridGap) / (cardMinWidth + gridGap)));
      setColumns(maxColumns ? Math.min(cols, maxColumns) : cols);
    });
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [cardMinWidth, gridGap, maxColumns]);

  const rows = Math.max(1, Math.ceil(items / Math.max(1, columns)));
  const totalCells = rows * Math.max(1, columns);

  const renderCell = (i: number) => {
    if (SkeletonRenderer !== undefined) {
      return typeof SkeletonRenderer === "function"
        ? SkeletonRenderer(i)
        : SkeletonRenderer;
    }
    return (
      <SkeletonBox
        height={toPx(cardHeight)}
        width="100%"
        radius="10px"
        animationDelay={`${i * 0.05}s`}
      />
    );
  };

  return (
    <div
      ref={containerRef}
      className={`${styles.grid}${gridClassName ? ` ${gridClassName}` : ""}`}
      style={{
        gridTemplateColumns: cappedGridColumns(cardMinWidth, gridGap, maxColumns),
        gap: `${gridGap}px`,
      }}
    >
      {Array.from({ length: totalCells }, (_, i) => (
        <div key={i} className={cardClassName}>
          {renderCell(i)}
        </div>
      ))}
    </div>
  );
};

export default SkeletonCardGrid;