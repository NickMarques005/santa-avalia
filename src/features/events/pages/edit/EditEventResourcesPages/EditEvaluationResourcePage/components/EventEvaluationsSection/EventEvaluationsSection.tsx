import React from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import {
  FilterControls,
  SearchInputControls,
  ViewToggleControls,
} from "@/shared/types/controls/control.types";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import EventEvaluationControls from "../EventEvaluationControls";
import EventEvaluationGrid from "../EventEvaluationGrid";
import EventEvaluationList from "../EventEvaluationList";
import { EvaluationItemActionHandlers } from "../../constants/evaluationItem.actions";
import {
  EventEvaluationFlagFilterValue,
  EventEvaluationSortValue,
  EventEvaluationStatusFilterValue,
  EventEvaluationViewType,
} from "../../types/event-evaluation.types";
import type { ActiveFilterPill } from "@/shared/components/filter/ActiveFilterPills/types";
import styles from "./EventEvaluationsSection.module.scss";

interface EventEvaluationsSectionProps extends EvaluationItemActionHandlers {
  items: BaseEvaluationItem[];
  total: number;
  isFilterActive: boolean;
  isLoading?: boolean;
  isForbidden?: boolean;
  searchControls: SearchInputControls;
  statusFilterControls: FilterControls<EventEvaluationStatusFilterValue>;
  flagFilterControls: FilterControls<EventEvaluationFlagFilterValue>;
  projectFilterControls: FilterControls<string>;
  projectOptions: { label: string; value: string }[];
  evaluatorFilterControls: FilterControls<string>;
  evaluatorOptions: { label: string; value: string }[];
  sorterControls: FilterControls<EventEvaluationSortValue>;
  viewToggleControls: ViewToggleControls<EventEvaluationViewType>;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  onExport?: () => void;
  activeFilters?: ActiveFilterPill[];
}

const EventEvaluationsSection: React.FC<EventEvaluationsSectionProps> = ({
  items,
  total,
  isFilterActive,
  isLoading,
  isForbidden,
  searchControls,
  statusFilterControls,
  flagFilterControls,
  projectFilterControls,
  projectOptions,
  evaluatorFilterControls,
  evaluatorOptions,
  sorterControls,
  viewToggleControls,
  paginationModel,
  onPaginationModelChange,
  onExport,
  activeFilters,
  ...actionHandlers
}) => {
  const viewMode = viewToggleControls.selected ?? "grid";
  const View = viewMode === "list" ? EventEvaluationList : EventEvaluationGrid;

  return (
    <div className={styles.section}>
      <EventEvaluationControls
        totalCount={total}
        searchControls={searchControls}
        statusFilterControls={statusFilterControls}
        flagFilterControls={flagFilterControls}
        projectFilterControls={projectFilterControls}
        projectOptions={projectOptions}
        evaluatorFilterControls={evaluatorFilterControls}
        evaluatorOptions={evaluatorOptions}
        sorterControls={sorterControls}
        viewToggleControls={viewToggleControls}
        onExport={onExport}
        activeFilters={activeFilters}
      />

      <View
        items={items}
        total={total}
        isFilterActive={isFilterActive}
        isLoading={isLoading}
        isForbidden={isForbidden}
        paginationModel={paginationModel}
        onPaginationModelChange={onPaginationModelChange}
        {...actionHandlers}
      />
    </div>
  );
};

export default EventEvaluationsSection;
