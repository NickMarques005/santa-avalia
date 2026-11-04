import React from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import { TbFileSearch } from "react-icons/tb";
import BaseList from "@/shared/components/display/list/BaseList";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import type { ReportItem } from "@/features/reports/types/report.types";
import EditResourceReportListCard from "../EditResourceReportListCard";
import { ReportItemActionHandlers } from "../../constants/reportItem.actions";

interface EventReportListProps extends ReportItemActionHandlers {
  items: ReportItem[];
  total: number;
  isFilterActive?: boolean;
  isLoading?: boolean;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
}

// Mesmo contrato do EventReportGrid, em linhas — `items` já é só a página atual (paginação do servidor).
const EventReportList: React.FC<EventReportListProps> = ({
  items,
  total,
  isFilterActive = false,
  isLoading = false,
  paginationModel,
  onPaginationModelChange,
  ...handlers
}) => {
  const totalPages = Math.max(1, Math.ceil(total / paginationModel.pageSize));

  return (
    <BaseList<ReportItem>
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
          title="Nenhum relatório encontrado"
          description={
            isFilterActive
              ? "Tente ajustar os filtros de busca."
              : "Este evento ainda não possui relatórios gerados."
          }
          icon={<TbFileSearch size={36} color="#cbd5e1" />}
          size="small"
          showCircularBackground
          centered
        />
      }
      renderItem={(report) => <EditResourceReportListCard report={report} {...handlers} />}
    />
  );
};

export default EventReportList;
