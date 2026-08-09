import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import EventDisciplineTable from "../EventDisciplineTable/EventDisciplineTable";
import EventDisciplineControls from "../EventDisciplineControls/EventDisciplineControls";
import { EditDisciplineItem } from "@/features/events/types/edit/discipline/discipline.types";
import { DisciplineTypeFilterValue } from "../../constants/disciplineTypeFilter.options";
import { DisciplineLinkageFilterValue } from "../../constants/disciplineLinkageFilter.options";
import { FilterControls, SearchInputControls } from "@/shared/types/controls/control.types";
import { DisciplineItemActionHandlers } from "../../constants/disciplineItem.actions";
import styles from "./EventDisciplinesSection.module.scss";
import { DisciplineSortValue } from "../../constants/disciplineSorter.options";

interface EventDisciplinesSectionProps extends DisciplineItemActionHandlers {
  items: EditDisciplineItem[];
  totalCount: number;
  isFilterActive: boolean;
  searchControls: SearchInputControls;
  typeFilterControls: FilterControls<DisciplineTypeFilterValue>;
  linkageFilterControls: FilterControls<DisciplineLinkageFilterValue>;
  sorterControls: FilterControls<DisciplineSortValue>;
  columns: GridColDef<EditDisciplineItem>[];
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  selectedCount: number;
  onClearSelection: () => void;
}

const EventDisciplinesSection: React.FC<EventDisciplinesSectionProps> = ({
  items,
  totalCount,
  isFilterActive,
  searchControls,
  typeFilterControls,
  linkageFilterControls,
  sorterControls,
  columns,
  paginationModel,
  onPaginationModelChange,
  selectedCount,
  onClearSelection,
}) => (
  <div className={styles.section}>
    <EventDisciplineControls
      totalCount={totalCount}
      searchControls={searchControls}
      typeFilterControls={typeFilterControls}
      linkageFilterControls={linkageFilterControls}
      sorterControls={sorterControls}
      selectedCount={selectedCount}
      onClearSelection={onClearSelection}
    />

    <EventDisciplineTable
      columns={columns}
      items={items}
      isFilterActive={isFilterActive}
      paginationModel={paginationModel}
      onPaginationModelChange={onPaginationModelChange}
    />
  </div>
);

export default EventDisciplinesSection;