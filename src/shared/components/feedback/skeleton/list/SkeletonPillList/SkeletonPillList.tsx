import { FC } from "react";
import styles from "./SkeletonPillList.module.scss";
import SkeletonBadge from "@/shared/components/feedback/skeleton/badge/SkeletonBadge";

interface SkeletonPillListProps {
  /** Número de pills a renderizar. Default: 6 */
  count?: number;
  /** Altura de cada pill. Default: 44 */
  pillHeight?: number;
  /** Gap entre pills. Default: 12 */
  gap?: number;
  className?: string;
}

// Larguras variadas que imitam labels de texto real (curto, médio, longo)
const PILL_WIDTHS = [120, 160, 100, 200, 140, 180, 110, 155, 130, 170];

const SkeletonPillList: FC<SkeletonPillListProps> = ({
  count = 6,
  pillHeight = 44,
  gap = 12,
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
        style={{ borderRadius: 12 }}
        animationDelay={`${i * 0.06}s`}
      />
    ))}
  </div>
);

export default SkeletonPillList;