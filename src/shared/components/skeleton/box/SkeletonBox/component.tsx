import styles from "./SkeletonBox.module.scss";
import { FC } from "react";
import { SkeletonBoxProps } from "./types";

const SkeletonBox: FC<SkeletonBoxProps> = ({ height = "16px", width = "100%", radius = "6px", style }) => {
  return (
    <div
      className={styles.skeleton}
      style={{ height, width, borderRadius: radius, ...style }}
    />
  );
};

export default SkeletonBox;