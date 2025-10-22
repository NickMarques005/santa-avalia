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

  const rowsToRender = Math.ceil(items / columns);

  const renderSkeletonForIndex = (cellIndex: number) => {
    // 1) prioridade para SkeletonRenderer (se definido)
    if (SkeletonRenderer !== undefined) {
      if (typeof SkeletonRenderer === "function") {
        return (SkeletonRenderer as (i: number) => React.ReactNode)(cellIndex);
      }
      return SkeletonRenderer as React.ReactNode;
    }

    // 2) se SkeletonComponent for uma função, pode ser:
    //    - uma referência de componente (ComponentType)
    //    - ou uma função render (index => ReactNode) — mas preferimos que essa última seja passada via SkeletonRenderer
    if (React.isValidElement(SkeletonComponent)) {
      // é um elemento React instanciado: clonamos e injetamos props úteis (height/cardHeight/style)
      return React.cloneElement(SkeletonComponent as React.ReactElement, {
        height: cardHeight,
        cardHeight,
        style: { width: "100%", boxSizing: "border-box" },
        index: cellIndex,
        key: `skeleton-el-${cellIndex}`,
      });
    }

    if (typeof SkeletonComponent === "function") {
      // é uma referência de componente (ComponentType). Instanciamos e passamos props compatíveis.
      const Comp = SkeletonComponent as React.ComponentType<any>;
      return (
        <Comp
          height={cardHeight}
          cardHeight={cardHeight}
          style={{ width: "100%", boxSizing: "border-box" }}
          index={cellIndex}
        />
      );
    }

    // fallback seguro: SkeletonBox
    return <SkeletonBox height={cardHeight} style={{ width: "100%" }} />;
  };

  return (
    <div ref={containerRef} className={clsx(styles.grid, gridClassName ?? styles.defaultGridColumn)}>
      {Array.from({ length: rowsToRender * columns }).map((_, i) => (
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