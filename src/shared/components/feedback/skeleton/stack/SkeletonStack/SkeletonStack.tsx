import { FC } from "react";
import SkeletonBox from "../../box/SkeletonBox";

interface SkeletonStackProps {
  /** número de linhas iguais empilhadas */
  lines?: number;
  height?: string | number;
  gap?: string;
  radius?: string | number;
  className?: string;
}

const SkeletonStack: FC<SkeletonStackProps> = ({
  lines = 4,
  height = "20px",
  gap = "1rem",
  radius = "6px",
  className,
}) => (
  <div
    style={{ display: "flex", flexDirection: "column", gap }}
    className={className}
    aria-hidden
  >
    {Array.from({ length: lines }, (_, i) => (
      <SkeletonBox
        key={i}
        height={height}
        radius={radius}
        animationDelay={`${i * 0.08}s`}
      />
    ))}
  </div>
);

export default SkeletonStack;