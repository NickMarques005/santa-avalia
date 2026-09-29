import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import EventFormTable from "../EventFormTable/EventFormTable";
import EventFormGrid from "../EventFormGrid/EventFormGrid";
import EventFormControls from "../EventFormControls/EventFormControls";
import { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";
import { FilterControls, SearchInputControls, ViewToggleControls } from "@/shared/types/controls/control.types";
import { FormItemActionHandlers } from "../../constants/formItem.actions";
import styles from "./EventFormsSection.module.scss";
import {
  EventFormAttentionFilterValue,
  EventFormSortValue,
  EventFormStatusFilterValue,
  EventFormViewType,
} from "../../types.ts/event-form.types";

interface EventFormsSectionProps extends FormItemActionHandlers {
  items: EditFormItem[];
  total: number;
  totalCount: number;
  isFilterActive: boolean;
  isLoading?: boolean;
  searchControls: SearchInputControls;
  statusFilterControls: FilterControls<EventFormStatusFilterValue>;
  projectFilterControls: FilterControls<string>;
  projectOptions: { label: string; value: string }[];
  sorterControls: FilterControls<EventFormSortValue>;
  viewToggleControls: ViewToggleControls<EventFormViewType>;
  attentionFilterControls: FilterControls<EventFormAttentionFilterValue>;
  columns: GridColDef<EditFormItem>[];
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  selectedCount: number;
  onClearSelection: () => void;
  onArchiveSelected?: () => void;
  onDeleteSelected?: () => void;
  onOpenItem?: (item: EditFormItem) => void;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  canManageResources?: boolean;
}

const EventFormsSection: React.FC<EventFormsSectionProps> = ({
  items,
  total,
  totalCount,
  isFilterActive,
  isLoading,
  searchControls,
  statusFilterControls,
  projectFilterControls,
  projectOptions,
  sorterControls,
  viewToggleControls,
  attentionFilterControls,
  columns,
  paginationModel,
  onPaginationModelChange,
  selectedCount,
  onClearSelection,
  onArchiveSelected,
  onDeleteSelected,
  onOpenItem,
  selectedIds,
  onToggleSelect,
  canManageResources,
  ...actionHandlers
}) => {
  const viewMode = viewToggleControls.selected ?? "grid";

  return (
    <div className={styles.section}>
      <EventFormControls
        totalCount={totalCount}
        searchControls={searchControls}
        statusFilterControls={statusFilterControls}
        projectFilterControls={projectFilterControls}
        projectOptions={projectOptions}
        sorterControls={sorterControls}
        viewToggleControls={viewToggleControls}
        attentionFilterControls={attentionFilterControls}
        selectedCount={selectedCount}
        onClearSelection={onClearSelection}
        onArchiveSelected={onArchiveSelected}
        onDeleteSelected={onDeleteSelected}
      />

      {viewMode === "list" ? (
        <EventFormTable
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
        <EventFormGrid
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

export default EventFormsSection;