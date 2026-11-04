import React from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import { TbClipboardX } from "react-icons/tb";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import EditResourceEvaluationCard from "../EditResourceEvaluationCard";
import { EvaluationItemActionHandlers } from "../../constants/evaluationItem.actions";

interface EventEvaluationGridProps extends EvaluationItemActionHandlers {
  items: BaseEvaluationItem[];
  total: number;
  isFilterActive?: boolean;
  isLoading?: boolean;
  isForbidden?: boolean;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
}

// `items` já é só a página atual (filtro/ordenação/paginação no cliente — ver useEventEvaluationList).
const EventEvaluationGrid: React.FC<EventEvaluationGridProps> = ({
  items,
  total,
  isFilterActive = false,
  isLoading = false,
  isForbidden = false,
  paginationModel,
  onPaginationModelChange,
  ...handlers
}) => {
  const totalPages = Math.max(1, Math.ceil(total / paginationModel.pageSize));

  return (
    <BaseGrid<BaseEvaluationItem>
      items={items}
      isEmpty={items.length === 0}
      initialLoading={isLoading}
      initialLoadingComponent={<SkeletonCardGrid gridGap={16} cardMinWidth={280} cardHeight={285} />}
      minCardWidth={280}
      maxColumns={5}
      gap={16}
      usePagination
      currentPage={paginationModel.page + 1}
      totalPages={totalPages}
      onPageChange={(page) => onPaginationModelChange({ ...paginationModel, page: page - 1 })}
      emptyComponent={
        <EmptyStateFallback
          title={isForbidden ? "Sem permissão para ver as avaliações" : "Nenhuma avaliação encontrada"}
          description={
            isForbidden
              ? "Apenas organizadores e quem gerencia avaliações enxergam esta lista."
              : isFilterActive
                ? "Tente ajustar os filtros de busca."
                : "As avaliações são criadas quando o evento começa. Este evento ainda não possui avaliações."
          }
          icon={<TbClipboardX size={36} color="#cbd5e1" />}
          size="small"
          showCircularBackground
          centered
        />
      }
      renderCard={(evaluation) => <EditResourceEvaluationCard evaluation={evaluation} {...handlers} />}
    />
  );
};

export default EventEvaluationGrid;
