import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import EventResourcesTable from "../EventResourcesTable/EventResourcesTable";
import EventResourceGrid from "../EventResourceGrid/EventResourceGrid";
import EventResourceControls from "../EventResourceControls/EventResourceControls";
import { ResourceOverviewItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import { ResourceTypeFilterValue, resourceTypeFilterOptions } from "../../constants/resourceTypeFilter.options";
import {
  ResourcesAttentionFilterValue,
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
  isLoading?: boolean;
  searchControls: SearchInputControls;
  typeFilterControls: FilterControls<ResourceTypeFilterValue>;
  typeOptions?: typeof resourceTypeFilterOptions;
  sorterControls: FilterControls<ResourcesTableSortValue>;
  viewToggleControls: ViewToggleControls<ResourcesTableViewType>;
  attentionFilterControls: FilterControls<ResourcesAttentionFilterValue>;
  columns: GridColDef<ResourceOverviewItem>[];
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  selectedCount: number;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onClearSelection: () => void;
  onDeleteSelected?: () => void;
  onOpenItem?: (item: ResourceOverviewItem) => void;
}

// `items` já vem só com a página atual (busca real via useListEventResources,
// paginação server-side) — nada de re-fatiar em memória aqui, diferente da
// versão mockada anterior. Grid e tabela reaproveitam a mesma página/total.
const EventResourcesSection: React.FC<EventResourcesSectionProps> = ({
  items,
  totalCount,
  isFilterActive,
  isLoading = false,
  searchControls,
  typeFilterControls,
  typeOptions,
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
  onDeleteSelected,
  onOpenItem,
  ...actionHandlers
}) => {
  const viewMode = viewToggleControls.selected ?? "list";

  const gridCurrentPage = paginationModel.page + 1;
  const gridTotalPages = Math.max(1, Math.ceil(totalCount / paginationModel.pageSize));

  return (
    <div className={styles.section}>
      <EventResourceControls
        totalCount={totalCount}
        searchControls={searchControls}
        typeFilterControls={typeFilterControls}
        typeOptions={typeOptions}
        sorterControls={sorterControls}
        viewToggleControls={viewToggleControls}
        attentionFilterControls={attentionFilterControls}
        selectedCount={selectedCount}
        onClearSelection={onClearSelection}
        onDeleteSelected={onDeleteSelected}
      />

      {viewMode === "list" ? (
        <EventResourcesTable
          columns={columns}
          items={items}
          total={totalCount}
          isFilterActive={isFilterActive}
          isLoading={isLoading}
          paginationModel={paginationModel}
          onPaginationModelChange={onPaginationModelChange}
          onRowClick={onOpenItem}
        />
      ) : (
        <EventResourceGrid
          items={items}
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
