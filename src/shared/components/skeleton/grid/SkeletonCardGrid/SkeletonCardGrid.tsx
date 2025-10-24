import React, { FC, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import styles from "./SkeletonCardGrid.module.scss";
import { SkeletonCardGridProps } from "./types";
import SkeletonBox from "../../box/SkeletonBox";

const DEFAULT_CARD_MIN_WIDTH = 250;
const DEFAULT_GRID_GAP = 16;

const SkeletonCardGrid: FC<SkeletonCardGridProps> = ({
  items = 4,
  cardHeight = "180px",
  rows = 0,
  rowSpacing = "0.75rem",
  SkeletonComponent = SkeletonBox,
  SkeletonRenderer,
  gridClassName,
  cardClassName,
  cardMinWidth = DEFAULT_CARD_MIN_WIDTH,
  gridGap = DEFAULT_GRID_GAP,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [columns, setColumns] = useState(1);

  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      const estimatedColumns = Math.floor((width + gridGap) / (cardMinWidth + gridGap));
      setColumns(Math.max(1, estimatedColumns));
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, [cardMinWidth, gridGap]);

  const rowsToRender = Math.max(1, Math.ceil(items / Math.max(1, columns)));

  type ElementProps = Record<string, unknown>;

  const renderSkeletonForIndex = (cellIndex: number) => {
    if (SkeletonRenderer !== undefined) {
      if (typeof SkeletonRenderer === "function") {
        return (SkeletonRenderer as (i: number) => React.ReactNode)(cellIndex);
      }
      return SkeletonRenderer as React.ReactNode;
    }

    if (React.isValidElement(SkeletonComponent)) {
      const el = SkeletonComponent as React.ReactElement<ElementProps>;
      return React.cloneElement(
        el,
        {
          height: cardHeight,
          cardHeight,
          style: { width: "100%", boxSizing: "border-box" },
          index: cellIndex,
          key: `skeleton-el-${cellIndex}`,
        } as Partial<ElementProps>
      );
    }

    if (typeof SkeletonComponent === "function") {
      const Comp = SkeletonComponent as React.ComponentType<ElementProps>;
      return (
        <Comp
          key={`skeleton-fn-${cellIndex}`}
          height={cardHeight}
          cardHeight={cardHeight}
          style={{ width: "100%", boxSizing: "border-box" }}
          index={cellIndex}
        />
      );
    }

    return <SkeletonBox key={`skeleton-box-${cellIndex}`} height={cardHeight} style={{ width: "100%" }} />;
  };

  const totalCells = rowsToRender * Math.max(1, columns);

  return (
    <div ref={containerRef} className={clsx(styles.grid, gridClassName ?? styles.defaultGridColumn)}>
      {Array.from({ length: totalCells }).map((_, i) => (
        <div key={i} className={clsx(styles.cardContainer, cardClassName)}>
          {rows > 0 ? (
            Array.from({ length: rows }).map((_, j) => (
              <div key={j} style={{ marginBottom: j !== rows - 1 ? rowSpacing : 0 }}>
                {renderSkeletonForIndex(i * rows + j)}
              </div>
            ))
          ) : (
            renderSkeletonForIndex(i)
          )}
        </div>
      ))}
    </div>
  );
};

export default SkeletonCardGrid;
