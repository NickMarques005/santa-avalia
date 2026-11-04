import { FC } from "react";
import StatCardGrid from "@/shared/components/composition/stat-card/StatCardGrid";
import SkeletonBox from "../../box/SkeletonBox";

interface SkeletonStatCardGridProps {
  /** Quantidade de cards — espelhar a do grid real evita salto de layout. */
  count?: number;
  cardHeight?: string | number;
  className?: string;
}

/**
 * Grid de stat cards em skeleton, no mesmo layout responsivo do StatCardGrid.
 * Para quando o grid inteiro ainda não pode ser montado; se os cards já
 * existem, prefira a prop `isLoading` de cada um.
 */
const SkeletonStatCardGrid: FC<SkeletonStatCardGridProps> = ({
  count = 4,
  cardHeight = 96,
  className,
}) => (
  <StatCardGrid className={className}>
    {Array.from({ length: count }, (_, i) => (
      <SkeletonBox
        key={i}
        height={cardHeight}
        radius="12px"
        animationDelay={`${i * 0.05}s`}
      />
    ))}
  </StatCardGrid>
);

export default SkeletonStatCardGrid;
