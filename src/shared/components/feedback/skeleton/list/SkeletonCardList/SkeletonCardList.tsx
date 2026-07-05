import { FC, ReactNode } from "react";
import clsx from "clsx";
import { SkeletonCardListProps } from "./types";
import styles from "./SkeletonCardList.module.scss";
import SkeletonBox from "../../box/SkeletonBox";

const SkeletonCardList: FC<SkeletonCardListProps> = ({
  items = 4,
  cardHeight = "80px",
  rows = 0,
  rowSpacing = "0.75rem",
  gap = "0.5rem",
  SkeletonRenderer,
  cardClassName,
  listClassName,
}) => {
  const renderCell = (cellIndex: number): ReactNode => {
    if (SkeletonRenderer !== undefined) {
      if (typeof SkeletonRenderer === "function") {
        return SkeletonRenderer(cellIndex);
      }
      return SkeletonRenderer;
    }
    return <SkeletonBox height={cardHeight} style={{ width: "100%" }} />;
  };

  return (
    <div style={{ gap }} className={clsx(styles.list, listClassName)}>
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className={clsx(styles.cardContainer, cardClassName)}>
          {rows > 0
            ? Array.from({ length: rows }).map((_, j) => (
                <div
                  key={j}
                  style={{ marginBottom: j !== rows - 1 ? rowSpacing : 0 }}
                >
                  {renderCell(i * rows + j)}
                </div>
              ))
            : renderCell(i)}
        </div>
      ))}
    </div>
  );
};

export default SkeletonCardList;
