import { FC } from "react";
import SkeletonBox from "../../box/SkeletonBox/component";
import { SkeletonTextBlockProps } from "./types";

const SkeletonTextBlock: FC<SkeletonTextBlockProps> = ({
  lines = 4,
  lineHeight = "16px",
  gap = "8px",
}) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap }}>
      {Array.from({ length: lines }).map((_, i) => (
        <SkeletonBox key={i} height={lineHeight} width={`${100 - i * 5}%`} />
      ))}
    </div>
  );
};

export default SkeletonTextBlock;