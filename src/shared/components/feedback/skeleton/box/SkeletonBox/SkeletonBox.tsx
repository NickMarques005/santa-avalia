import { FC } from "react";
import styles from "./SkeletonBox.module.scss";

interface SkeletonBoxProps {
  height?: string | number;
  width?: string | number;
  radius?: string | number;
  className?: string;
  style?: React.CSSProperties;
  animationDelay?: string;
}

const toPx = (v?: string | number) =>
  v == null ? undefined : typeof v === "number" ? `${v}px` : v;

const SkeletonBox: FC<SkeletonBoxProps> = ({
  height = "16px",
  width = "100%",
  radius = "6px",
  className,
  style,
  animationDelay,
}) => (
  <div
    className={`${styles.skeleton}${className ? ` ${className}` : ""}`}
    style={{
      height: toPx(height),
      width: toPx(width),
      borderRadius: toPx(radius),
      animationDelay,
      ...style,
    }}
    aria-hidden
  />
);

export default SkeletonBox;