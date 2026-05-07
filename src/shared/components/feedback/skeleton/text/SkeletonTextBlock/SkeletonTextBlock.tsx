import { FC } from "react";
import SkeletonBox from "../../box/SkeletonBox";

interface LineSpec {
  width?: string | number;
  height?: string | number;
}

interface SkeletonTextBlockProps {
  lines?: number | LineSpec[];
  lineHeight?: string | number;
  gap?: string;
  className?: string;
}

const DEFAULT_WIDTHS = ["100%", "85%", "70%", "55%", "40%"];

const SkeletonTextBlock: FC<SkeletonTextBlockProps> = ({
  lines = 3,
  lineHeight = "14px",
  gap = "8px",
  className,
}) => {
  const resolvedLines: LineSpec[] =
    typeof lines === "number"
      ? Array.from({ length: lines }, (_, i) => ({
          width: DEFAULT_WIDTHS[i] ?? `${Math.max(30, 100 - i * 15)}%`,
        }))
      : lines;

  return (
    <div
      style={{ display: "flex", flexDirection: "column", gap }}
      className={className}
      aria-hidden
    >
      {resolvedLines.map((ln, i) => (
        <SkeletonBox
          key={i}
          height={ln.height ?? lineHeight}
          width={ln.width ?? "100%"}
          animationDelay={`${i * 0.06}s`}
        />
      ))}
    </div>
  );
};

export default SkeletonTextBlock;