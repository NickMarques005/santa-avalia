import { FC, ReactNode } from "react";
import SkeletonBox from "../../box/SkeletonBox";
import SkeletonCardGrid from "../../grid/SkeletonCardGrid";
import SkeletonCardList from "../../list/SkeletonCardList";
import SkeletonStatCardGrid from "../../stats/SkeletonStatCardGrid";

interface PageSkeletonProps {
  /** Quantidade de stat cards no topo (0 = sem grid de stats). */
  stats?: number;
  /** Alturas (px) dos blocos entre os stats e o conteúdo: banner, filtros, controls, sliders… */
  sections?: number[];
  /**
   * Placeholder da lista/grid de recursos no fim da página. Prefira passar o
   * próprio renderer da lista em loading (ex.: `<XRenderer ... isLoading />`):
   * assim o skeleton usa o mesmo grid e o mesmo formato de item da página real.
   */
  content?: "grid" | "list" | "none" | ReactNode;
  contentItems?: number;
  contentCardHeight?: string | number;
}

/**
 * Skeleton base de página para o carregamento inicial dos dados básicos
 * (stats, banners, resumos). É um fragmento: o espaçamento vem do layout pai,
 * igual ao da página real.
 */
const PageSkeleton: FC<PageSkeletonProps> = ({
  stats = 0,
  sections = [],
  content = "grid",
  contentItems = 6,
  contentCardHeight,
}) => (
  <>
    {stats > 0 && <SkeletonStatCardGrid count={stats} />}
    {sections.map((height, i) => (
      <SkeletonBox key={i} height={height} radius="12px" animationDelay={`${i * 0.05}s`} />
    ))}
    {content === "grid" ? (
      <SkeletonCardGrid items={contentItems} cardHeight={contentCardHeight ?? 180} />
    ) : content === "list" ? (
      <SkeletonCardList
        items={contentItems}
        cardHeight={typeof contentCardHeight === "number" ? `${contentCardHeight}px` : (contentCardHeight ?? "80px")}
      />
    ) : content === "none" ? null : (
      content
    )}
  </>
);

export default PageSkeleton;
