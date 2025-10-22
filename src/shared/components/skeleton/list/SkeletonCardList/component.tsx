import React, { FC } from "react";
import clsx from "clsx";
import { SkeletonCardListProps } from "./types";
import styles from "./SkeletonCardList.module.scss";
import SkeletonBox from "../../box/SkeletonBox";

const SkeletonCardList: FC<SkeletonCardListProps> = ({
  items = 4,
  cardHeight = "80px",
  rows = 0,
  rowSpacing = "0.75rem",
  SkeletonComponent = SkeletonBox,
  SkeletonRenderer,
  cardClassName,
  listClassName,
}) => {
  const renderSkeletonForIndex = (cellIndex: number) => {
    // 1) prioridade: SkeletonRenderer
    if (SkeletonRenderer !== undefined) {
      if (typeof SkeletonRenderer === "function") {
        return (SkeletonRenderer as (i: number) => React.ReactNode)(cellIndex);
      }
      return SkeletonRenderer as React.ReactNode;
    }

    // 2) se SkeletonComponent for um elemento já instanciado
    if (React.isValidElement(SkeletonComponent)) {
      return React.cloneElement(SkeletonComponent as React.ReactElement, {
        height: cardHeight,
        cardHeight,
        style: { width: "100%", boxSizing: "border-box" },
        index: cellIndex,
        key: `skeleton-el-${cellIndex}`,
      });
    }

    // 3) se for referência de componente
    if (typeof SkeletonComponent === "function") {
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

    // 4) fallback seguro
    return <SkeletonBox height={cardHeight} style={{ width: "100%" }} />;
  };

  return (
    <div className={clsx(styles.list, listClassName)}>
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className={clsx(styles.cardContainer, cardClassName)}>
          {rows > 0
            ? Array.from({ length: rows }).map((_, j) => (
                <div key={j} style={{ marginBottom: j !== rows - 1 ? rowSpacing : 0 }}>
                  {renderSkeletonForIndex(i * rows + j)}
                </div>
              ))
            : renderSkeletonForIndex(i)}
        </div>
      ))}
    </div>
  );
};

export default SkeletonCardList;