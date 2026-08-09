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
import { ProjectStatusFilterValue } from "../../constants/projectStatusFilter.options";
import {
  ProjectSortValue,
  ProjectViewType,
} from "../../hooks/useEventProjectControls";
import { ProjectItemActionHandlers } from "../../constants/projectItem.actions";
import styles from "./EventProjectsSection.module.scss";

interface EventProjectsSectionProps extends ProjectItemActionHandlers {
  items: EditProjectItem[];
  totalCount: number;
  isFilterActive: boolean;
  searchControls: SearchInputControls;
  statusFilterControls: FilterControls<ProjectStatusFilterValue>;
  disciplineFilterControls: FilterControls<string>;
  disciplineOptions: { label: string; value: string }[];
  sorterControls: FilterControls<ProjectSortValue>;
  viewToggleControls: ViewToggleControls<ProjectViewType>;
  columns: GridColDef<EditProjectItem>[];
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  selectedCount: number;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onClearSelection: () => void;
  onOpenItem?: (item: EditProjectItem) => void;
}

const EventProjectsSection: React.FC<
  EventProjectsSectionProps
> = ({
  items,
  totalCount,
  isFilterActive,
  searchControls,
  statusFilterControls,
  disciplineFilterControls,
  disciplineOptions,
  sorterControls,
  viewToggleControls,
  columns,
  paginationModel,
  onPaginationModelChange,
  selectedCount,
  selectedIds,
  onToggleSelect,
  onClearSelection,
  onOpenItem,
  ...actionHandlers
}) => {
  const viewMode = viewToggleControls.selected ?? "grid";

  const gridCurrentPage = paginationModel.page + 1;
  const gridTotalPages = Math.max(
    1,
    Math.ceil(items.length / paginationModel.pageSize),
  );
  const gridPageItems = items.slice(
    paginationModel.page * paginationModel.pageSize,
    paginationModel.page * paginationModel.pageSize + paginationModel.pageSize,
  );

  return (
    <div className={styles.section}>
      <EventProjectControls
        totalCount={totalCount}
        searchControls={searchControls}
        statusFilterControls={statusFilterControls}
        disciplineFilterControls={disciplineFilterControls}
        disciplineOptions={disciplineOptions}
        sorterControls={sorterControls}
        viewToggleControls={viewToggleControls}
        selectedCount={selectedCount}
        onClearSelection={onClearSelection}
      />

      {viewMode === "list" ? (
        <EventProjectTable
          columns={columns}
          items={items}
          isFilterActive={isFilterActive}
          paginationModel={paginationModel}
          onPaginationModelChange={onPaginationModelChange}
        />
      ) : (
        <EventProjectGrid
          items={gridPageItems}
          isFilterActive={isFilterActive}
          onOpenItem={onOpenItem}
          currentPage={gridCurrentPage}
          totalPages={gridTotalPages}
          onPageChange={(page) =>
            onPaginationModelChange({ ...paginationModel, page: page - 1 })
          }
          selectedIds={selectedIds}
          onToggleSelect={onToggleSelect}
          {...actionHandlers}
        />
      )}
    </div>
  );
};

export default EventProjectsSection;
