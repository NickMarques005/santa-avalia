import { FC } from "react";
import styles from "./SkeletonInlineList.module.scss";
import { SkeletonInlineListProps } from "./types";
import SkeletonBox from "../../box/SkeletonBox";

const SkeletonInlineList: FC<SkeletonInlineListProps> = ({
  items = 5,
  width = "80px",
  height = "24px",
  SkeletonComponent = SkeletonBox,
}) => {
  return (
    <div className={styles.list}>
      {Array.from({ length: items }).map((_, i) => (
        <SkeletonComponent
          key={i}
          width={width}
          height={height}
          radius="12px"
        />
      ))}
    </div>
  );
};

export default SkeletonInlineList;