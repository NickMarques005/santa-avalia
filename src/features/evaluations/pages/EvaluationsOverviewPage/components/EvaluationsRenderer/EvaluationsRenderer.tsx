import SkeletonEvaluationGridCard from "@/shared/components/feedback/skeleton/card/evaluation/SkeletonEvaluationGridCard";
import SkeletonEvaluationListCard from "@/shared/components/feedback/skeleton/card/evaluation/SkeletonEvaluationListCard";
import BaseList from "@/shared/components/display/list/BaseList";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { LuClipboardX, LuSearchX } from "react-icons/lu";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import EvaluationCard from "@/features/evaluations/components/_cards/EvaluationCard/EvaluationCard";

interface EvaluationsRendererProps {
  view: RenderViewType;
  evaluations: BaseEvaluationItem[];
  hasActiveFilters: boolean;
  isLoading?: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onEvaluationClick?: (evaluation: BaseEvaluationItem) => void;
}

const EvaluationsRenderer = ({
  view,
  evaluations,
  hasActiveFilters,
  isLoading = false,
  currentPage,
  totalPages,
  onPageChange,
  onEvaluationClick,
}: EvaluationsRendererProps) => {
  const emptyComponent = (
    <EmptyStateFallback
      icon={
        hasActiveFilters ? (
          <LuSearchX aria-hidden="true" />
        ) : (
          <LuClipboardX aria-hidden="true" />
        )
      }
      title="Nenhuma avaliação encontrada"
      description={
        hasActiveFilters
          ? "Não há avaliações que correspondam aos filtros selecionados."
          : "Ainda não há avaliações. Quando houver eventos disponíveis, elas aparecerão aqui."
      }
      size="medium"
      variant="minimal"
    />
  );

  const cardProps = (evaluation: BaseEvaluationItem) => ({
    evaluation,
    onClick: onEvaluationClick,
  });

  if (view === "list") {
    return (
      <BaseList<BaseEvaluationItem>
        items={evaluations}
        renderItem={(e) => <EvaluationCard {...cardProps(e)} variant="list" />}
        skeletonItem={<SkeletonEvaluationListCard />}
        initialLoading={isLoading}
        gap={8}
        emptyComponent={emptyComponent}
        usePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    );
  }

  return (
    <BaseGrid<BaseEvaluationItem>
      items={evaluations}
      renderCard={(e) => <EvaluationCard {...cardProps(e)} variant="grid" />}
      skeletonCard={<SkeletonEvaluationGridCard />}
      initialLoading={isLoading}
      minCardWidth={300}
      gap={16}
      emptyComponent={emptyComponent}
      usePagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
    />
  );
};

export default EvaluationsRenderer;
