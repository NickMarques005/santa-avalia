import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import {
  FilterControls,
  SearchInputControls,
  ViewToggleControls,
} from "@/shared/types/controls/control.types";
import EventProjectTable from "../EventProjectTable/EventProjectTable";
import EventProjectGrid from "../EventProjectGrid/EventProjectGrid";
import EventProjectControls from "../EventProjectControls/EventProjectControls";
import { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";
import { ProjectPublishFilterValue } from "../../constants/projectPublishFilter.options";
import { ProjectScheduleFilterValue } from "../../constants/projectScheduleFilter.options";
import {
  ProjectAttentionFilterValue,
  ProjectSortValue,
  ProjectViewType,
} from "../../hooks/useEventProjectControls";
import { ProjectItemActionHandlers } from "../../constants/projectItem.actions";
import styles from "./EventProjectsSection.module.scss";

interface EventProjectsSectionProps extends ProjectItemActionHandlers {
  items: EditProjectItem[];
  total: number;
  totalCount: number;
  isFilterActive: boolean;
  isLoading?: boolean;
  searchControls: SearchInputControls;
  publishFilterControls: FilterControls<ProjectPublishFilterValue>;
  scheduleFilterControls: FilterControls<ProjectScheduleFilterValue>;
  disciplineFilterControls: FilterControls<string>;
  disciplineOptions: { label: string; value: string }[];
  sorterControls: FilterControls<ProjectSortValue>;
  viewToggleControls: ViewToggleControls<ProjectViewType>;
  attentionFilterControls: FilterControls<ProjectAttentionFilterValue>;
  columns: GridColDef<EditProjectItem>[];
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  selectedCount: number;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onClearSelection: () => void;
  onArchiveSelected?: () => void;
  onDeleteSelected?: () => void;
  onOpenItem?: (item: EditProjectItem) => void;
  canManageResources?: boolean;
}

const EventProjectsSection: React.FC<
  EventProjectsSectionProps
> = ({
  items,
  total,
  totalCount,
  isFilterActive,
  isLoading,
  searchControls,
  publishFilterControls,
  scheduleFilterControls,
  disciplineFilterControls,
  disciplineOptions,
  sorterControls,
  viewToggleControls,
  attentionFilterControls,
  columns,
  paginationModel,
  onPaginationModelChange,
  selectedCount,
  selectedIds,
  onToggleSelect,
  onClearSelection,
  onArchiveSelected,
  onDeleteSelected,
  onOpenItem,
  canManageResources,
  ...actionHandlers
}) => {
  const viewMode = viewToggleControls.selected ?? "grid";

  return (
    <div className={styles.section}>
      <EventProjectControls
        totalCount={totalCount}
        searchControls={searchControls}
        publishFilterControls={publishFilterControls}
        scheduleFilterControls={scheduleFilterControls}
        disciplineFilterControls={disciplineFilterControls}
        disciplineOptions={disciplineOptions}
        sorterControls={sorterControls}
        viewToggleControls={viewToggleControls}
        attentionFilterControls={attentionFilterControls}
        selectedCount={selectedCount}
        onClearSelection={onClearSelection}
        onArchiveSelected={onArchiveSelected}
        onDeleteSelected={onDeleteSelected}
      />

      {viewMode === "list" ? (
        <EventProjectTable
          columns={columns}
          items={items}
          total={total}
          isFilterActive={isFilterActive}
          isLoading={isLoading}
          paginationModel={paginationModel}
          onPaginationModelChange={onPaginationModelChange}
          onRowClick={onOpenItem}
        />
      ) : (
        <EventProjectGrid
          items={items}
          total={total}
          isFilterActive={isFilterActive}
          isLoading={isLoading}
          onOpenItem={onOpenItem}
          paginationModel={paginationModel}
          onPaginationModelChange={onPaginationModelChange}
          selectedIds={selectedIds}
          onToggleSelect={onToggleSelect}
          canManageResources={canManageResources}
          {...actionHandlers}
        />
      )}
    </div>
  );
};

export default EventProjectsSection;
