import { FC } from "react";
import styles from "./SkeletonCircle.module.scss";

interface SkeletonCircleProps {
  size?: string | number;
  className?: string;
  style?: React.CSSProperties;
  animationDelay?: string;
}

const toPx = (v?: string | number) =>
  v == null ? undefined : typeof v === "number" ? `${v}px` : v;

const SkeletonCircle: FC<SkeletonCircleProps> = ({
  size = 40,
  className,
  style,
  animationDelay,
}) => (
  <div
    className={`${styles.circle}${className ? ` ${className}` : ""}`}
    style={{
      width: toPx(size),
      height: toPx(size),
      animationDelay,
      ...style,
    }}
    aria-hidden
  />
);

export default SkeletonCircle;