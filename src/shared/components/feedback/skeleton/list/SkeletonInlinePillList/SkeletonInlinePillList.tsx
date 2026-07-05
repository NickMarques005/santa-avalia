import { FC } from "react";
import styles from "./SkeletonInlinePillList.module.scss";
import SkeletonBadge from "@/shared/components/feedback/skeleton/badge/SkeletonBadge";

interface SkeletonInlinePillListProps {
  count?: number;
  pillHeight?: number;
  gap?: number;
  className?: string;
}

const PILL_WIDTHS = [160, 120, 200, 140, 180, 110, 155, 130, 170, 100];

const SkeletonInlinePillList: FC<SkeletonInlinePillListProps> = ({
  count = 5,
  pillHeight = 46,
  gap = 10,
  className,
}) => (
  <div
    className={`${styles.list}${className ? ` ${className}` : ""}`}
    style={{ gap }}
    aria-hidden
  >
    {Array.from({ length: count }, (_, i) => (
      <SkeletonBadge
        key={i}
        width={PILL_WIDTHS[i % PILL_WIDTHS.length]}
        height={pillHeight}
        style={{ borderRadius: 999, flexShrink: 0 }}
        animationDelay={`${i * 0.06}s`}
      />
    ))}
  </div>
);

export default SkeletonInlinePillList;
