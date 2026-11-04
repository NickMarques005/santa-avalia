import React from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import { TbFileSearch } from "react-icons/tb";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import type { ReportItem } from "@/features/reports/types/report.types";
import EditResourceReportCard from "../EditResourceReportCard";
import { ReportItemActionHandlers } from "../../constants/reportItem.actions";

interface EventReportGridProps extends ReportItemActionHandlers {
  items: ReportItem[];
  total: number;
  isFilterActive?: boolean;
  isLoading?: boolean;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
}

const EventReportGrid: React.FC<EventReportGridProps> = ({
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
    <BaseGrid<ReportItem>
      items={items}
      isEmpty={items.length === 0}
      initialLoading={isLoading}
      initialLoadingComponent={
        <SkeletonCardGrid gridGap={16} cardMinWidth={280} cardHeight={285} />
      }
      minCardWidth={280}
      maxColumns={5}
      gap={16}
      usePagination
      currentPage={paginationModel.page + 1}
      totalPages={totalPages}
      onPageChange={(page) =>
        onPaginationModelChange({ ...paginationModel, page: page - 1 })
      }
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
      renderCard={(report) => (
        <EditResourceReportCard report={report} {...handlers} />
      )}
    />
  );
};

export default EventReportGrid;
