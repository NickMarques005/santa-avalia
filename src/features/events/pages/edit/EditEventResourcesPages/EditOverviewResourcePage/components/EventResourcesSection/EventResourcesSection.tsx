import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import EventResourcesTable from "../EventResourcesTable/EventResourcesTable";
import EventResourceGrid from "../EventResourceGrid/EventResourceGrid";
import EventResourceControls from "../EventResourceControls/EventResourceControls";
import { ResourceOverviewItem } from "@/features/events/types/edit/resource/resource-overview.types";
import { ResourceTypeFilterValue } from "../../constants/resourceTypeFilter.options";
import {
  ResourcesTableSortValue,
  ResourcesTableViewType,
} from "../../hooks/useEventResourcesControls";
import styles from "./EventResourcesSection.module.scss";
import { ResourceItemActionHandlers } from "../../constants/resourceItem.actions";
import { FilterControls, SearchInputControls, ViewToggleControls } from "@/shared/types/controls/control.types";

interface EventResourcesSectionProps extends ResourceItemActionHandlers {
  items: ResourceOverviewItem[];
  totalCount: number;
  isFilterActive: boolean;
  searchControls: SearchInputControls;
  typeFilterControls: FilterControls<ResourceTypeFilterValue>;
  sorterControls: FilterControls<ResourcesTableSortValue>;
  viewToggleControls: ViewToggleControls<ResourcesTableViewType>;
  columns: GridColDef<ResourceOverviewItem>[];
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  selectedCount: number;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onClearSelection: () => void;
  onOpenItem?: (item: ResourceOverviewItem) => void;
}

const EventResourcesSection: React.FC<EventResourcesSectionProps> = ({
  items,
  totalCount,
  isFilterActive,
  searchControls,
  typeFilterControls,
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
  const viewMode = viewToggleControls.selected ?? "list";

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
      <EventResourceControls
        totalCount={totalCount}
        searchControls={searchControls}
        typeFilterControls={typeFilterControls}
        sorterControls={sorterControls}
        viewToggleControls={viewToggleControls}
        selectedCount={selectedCount}
        onClearSelection={onClearSelection}
      />

      {viewMode === "list" ? (
        <EventResourcesTable
          columns={columns}
          items={items}
          isFilterActive={isFilterActive}
          paginationModel={paginationModel}
          onPaginationModelChange={onPaginationModelChange}
        />
      ) : (
        <EventResourceGrid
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

export default EventResourcesSection;
