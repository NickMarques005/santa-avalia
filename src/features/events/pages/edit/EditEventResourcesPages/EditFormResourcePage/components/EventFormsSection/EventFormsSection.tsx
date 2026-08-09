import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import EventFormTable from "../EventFormTable/EventFormTable";
import EventFormGrid from "../EventFormGrid/EventFormGrid";
import EventFormControls from "../EventFormControls/EventFormControls";
import { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";
import { FilterControls, SearchInputControls, ViewToggleControls } from "@/shared/types/controls/control.types";
import { FormItemActionHandlers } from "../../constants/formItem.actions";
import styles from "./EventFormsSection.module.scss";
import { EventFormSortValue, EventFormStatusFilterValue, EventFormViewType } from "../../types.ts/event-form.types";
import { ProjectFormItem } from "@/features/form/types/form.item.types";

interface EventFormsSectionProps extends FormItemActionHandlers {
  items: EditFormItem[];
  totalCount: number;
  isFilterActive: boolean;
  searchControls: SearchInputControls;
  statusFilterControls: FilterControls<EventFormStatusFilterValue>;
  projectFilterControls: FilterControls<string>;
  projectOptions: { label: string; value: string }[];
  sorterControls: FilterControls<EventFormSortValue>;
  viewToggleControls: ViewToggleControls<EventFormViewType>;
  columns: GridColDef<EditFormItem>[];
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  selectedCount: number;
  onClearSelection: () => void;
  onOpenItem?: (item: EditFormItem) => void;
}

const EventFormsSection: React.FC<EventFormsSectionProps> = ({
  items,
  totalCount,
  isFilterActive,
  searchControls,
  statusFilterControls,
  projectFilterControls,
  projectOptions,
  sorterControls,
  viewToggleControls,
  columns,
  paginationModel,
  onPaginationModelChange,
  selectedCount,
  onClearSelection,
  onOpenItem,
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
        selectedCount={selectedCount}
        onClearSelection={onClearSelection}
      />

      {viewMode === "list" ? (
        <EventFormTable
          columns={columns}
          items={items}
          isFilterActive={isFilterActive}
          paginationModel={paginationModel}
          onPaginationModelChange={onPaginationModelChange}
        />
      ) : (
        <EventFormGrid
          items={items as ProjectFormItem[]}
          isFilterActive={isFilterActive}
          onOpenItem={onOpenItem}
          paginationModel={paginationModel}
          onPaginationModelChange={onPaginationModelChange}
          {...actionHandlers}
        />
      )}
    </div>
  );
};

export default EventFormsSection;