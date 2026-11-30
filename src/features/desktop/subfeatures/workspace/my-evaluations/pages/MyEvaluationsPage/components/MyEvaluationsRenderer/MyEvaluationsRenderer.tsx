import SkeletonEvaluationGridCard from "@/shared/components/feedback/skeleton/card/evaluation/SkeletonEvaluationGridCard";
import SkeletonEvaluationListCard from "@/shared/components/feedback/skeleton/card/evaluation/SkeletonEvaluationListCard";
import BaseList from "@/shared/components/display/list/BaseList";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import EvaluationCard from "@/features/evaluations/components/_cards/EvaluationCard/EvaluationCard";
import EmptyMyEvaluationFallback from "../EmptyMyEvaluationsFallback";

interface MyEvaluationsRendererProps {
  view: RenderViewType;
  evaluations: BaseEvaluationItem[];
  hasActiveFilters: boolean;
  isLoading?: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onEvaluationClick?: (evaluation: BaseEvaluationItem) => void;
}

const MyEvaluationsRenderer = ({
  view,
  evaluations,
  hasActiveFilters,
  isLoading = false,
  currentPage,
  totalPages,
  onPageChange,
  onEvaluationClick,
}: MyEvaluationsRendererProps) => {

    const emptyComponent = (
    <EmptyMyEvaluationFallback hasActiveFilters={hasActiveFilters} />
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

export default MyEvaluationsRenderer;
