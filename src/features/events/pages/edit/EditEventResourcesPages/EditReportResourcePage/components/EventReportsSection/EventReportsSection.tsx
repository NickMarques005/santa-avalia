import React from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import type { ReportItem } from "@/features/reports/types/report.types";
import type { ReportListControlsApi } from "@/features/reports/hooks/useReportListControls";
import ReportListControls from "@/features/reports/components/ReportListControls";
import EventReportGrid from "../EventReportGrid";
import EventReportList from "../EventReportList";
import { ReportItemActionHandlers } from "../../constants/reportItem.actions";
import styles from "./EventReportsSection.module.scss";

interface EventReportsSectionProps extends ReportItemActionHandlers {
  items: ReportItem[];
  total: number;
  isLoading?: boolean;
  controls: ReportListControlsApi;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
}

const EventReportsSection: React.FC<EventReportsSectionProps> = ({
  items,
  total,
  isLoading,
  controls,
  paginationModel,
  onPaginationModelChange,
  ...actionHandlers
}) => {
  const viewMode = controls.viewToggleControls.selected ?? "grid";
  const View = viewMode === "list" ? EventReportList : EventReportGrid;

  return (
    <div className={styles.section}>
      <ReportListControls controls={controls} totalCount={total} />

      <View
        items={items}
        total={total}
        isFilterActive={controls.isFilterActive}
        isLoading={isLoading}
        paginationModel={paginationModel}
        onPaginationModelChange={onPaginationModelChange}
        {...actionHandlers}
      />
    </div>
  );
};

export default EventReportsSection;
