import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import EventDisciplineTable from "../EventDisciplineTable/EventDisciplineTable";
import EventDisciplineControls from "../EventDisciplineControls/EventDisciplineControls";
import { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import { DisciplineTypeFilterValue } from "../../constants/disciplineTypeFilter.options";
import { DisciplineLinkageFilterValue } from "../../constants/disciplineLinkageFilter.options";
import { DisciplineAcademicResponsibleFilterValue } from "../../constants/disciplineAcademicResponsibleFilter.options";
import { FilterControls, SearchInputControls } from "@/shared/types/controls/control.types";
import { DisciplineItemActionHandlers } from "../../constants/disciplineItem.actions";
import styles from "./EventDisciplinesSection.module.scss";
import { DisciplineSortValue } from "../../constants/disciplineSorter.options";

interface EventDisciplinesSectionProps extends DisciplineItemActionHandlers {
  items: EditDisciplineItem[];
  total: number;
  totalCount: number;
  isFilterActive: boolean;
  isLoading?: boolean;
  searchControls: SearchInputControls;
  typeFilterControls: FilterControls<DisciplineTypeFilterValue>;
  linkageFilterControls: FilterControls<DisciplineLinkageFilterValue>;
  academicResponsibleFilterControls: FilterControls<DisciplineAcademicResponsibleFilterValue>;
  sorterControls: FilterControls<DisciplineSortValue>;
  columns: GridColDef<EditDisciplineItem>[];
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  selectedCount: number;
  onClearSelection: () => void;
  onBulkDelete?: () => void;
  canDelete?: boolean;
}

const EventDisciplinesSection: React.FC<EventDisciplinesSectionProps> = ({
  items,
  total,
  totalCount,
  isFilterActive,
  isLoading,
  searchControls,
  typeFilterControls,
  linkageFilterControls,
  academicResponsibleFilterControls,
  sorterControls,
  columns,
  paginationModel,
  onPaginationModelChange,
  selectedCount,
  onClearSelection,
  onBulkDelete,
  canDelete,
  onOpenDiscipline,
}) => (
  <div className={styles.section}>
    <EventDisciplineControls
      totalCount={totalCount}
      searchControls={searchControls}
      typeFilterControls={typeFilterControls}
      linkageFilterControls={linkageFilterControls}
      academicResponsibleFilterControls={academicResponsibleFilterControls}
      sorterControls={sorterControls}
      selectedCount={selectedCount}
      onClearSelection={onClearSelection}
      onBulkDelete={onBulkDelete}
      canDelete={canDelete}
    />

    <EventDisciplineTable
      columns={columns}
      items={items}
      total={total}
      isFilterActive={isFilterActive}
      isLoading={isLoading}
      paginationModel={paginationModel}
      onPaginationModelChange={onPaginationModelChange}
      onRowClick={onOpenDiscipline}
    />
  </div>
);

export default EventDisciplinesSection;