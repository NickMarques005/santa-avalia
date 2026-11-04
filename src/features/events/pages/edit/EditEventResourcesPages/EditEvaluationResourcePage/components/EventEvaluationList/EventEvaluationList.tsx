import React from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import { TbClipboardX } from "react-icons/tb";
import BaseList from "@/shared/components/display/list/BaseList";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import EditResourceEvaluationListCard from "../EditResourceEvaluationListCard";
import { EvaluationItemActionHandlers } from "../../constants/evaluationItem.actions";

interface EventEvaluationListProps extends EvaluationItemActionHandlers {
  items: BaseEvaluationItem[];
  total: number;
  isFilterActive?: boolean;
  isLoading?: boolean;
  isForbidden?: boolean;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
}

// Mesmo contrato do EventEvaluationGrid, em linhas.
const EventEvaluationList: React.FC<EventEvaluationListProps> = ({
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
    <BaseList<BaseEvaluationItem>
      items={items}
      isEmpty={!isLoading && items.length === 0}
      initialLoading={isLoading}
      gap={12}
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
      renderItem={(evaluation) => <EditResourceEvaluationListCard evaluation={evaluation} {...handlers} />}
    />
  );
};

export default EventEvaluationList;
