import { FC } from "react";
import styles from "./SkeletonBadge.module.scss";

interface SkeletonBadgeProps {
  width?: string | number;
  height?: string | number;
  className?: string;
  style?: React.CSSProperties;
  animationDelay?: string;
}

const toPx = (v?: string | number) =>
  v == null ? undefined : typeof v === "number" ? `${v}px` : v;

const SkeletonBadge: FC<SkeletonBadgeProps> = ({
  width = 80,
  height = 24,
  className,
  style,
  animationDelay,
}) => (
  <div
    className={`${styles.badge}${className ? ` ${className}` : ""}`}
    style={{
      width: toPx(width),
      height: toPx(height),
      animationDelay,
      ...style,
    }}
    aria-hidden
  />
);

export default SkeletonBadge;