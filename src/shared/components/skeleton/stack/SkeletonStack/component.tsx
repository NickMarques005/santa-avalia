import { FC } from "react";
import styles from "./SkeletonStack.module.scss";
import { SkeletonStackProps } from "./types";
import SkeletonBox from "../../box/SkeletonBox";

const SkeletonStack: FC<SkeletonStackProps> = ({ lines = 4, height = "20px", gap = "1rem", radius = "6px" }) => {
  return (
    <div className={styles.stack} style={{ gap }}>
      {Array.from({ length: lines }).map((_, i) => (
        <SkeletonBox key={i} height={height} radius={radius} />
      ))}
    </div>
  );
};

export default SkeletonStack;
