import React from "react";
import { LuUserX } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import BasePillCard from "@/shared/components/display/card/_base/BasePillCard";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import {
  disciplineTypeFilterOptions,
  DisciplineTypeFilterValue,
} from "../../constants/disciplineTypeFilter.options";
import {
  disciplineLinkageFilterOptions,
  DisciplineLinkageFilterValue,
} from "../../constants/disciplineLinkageFilter.options";
import {
  disciplineSorterOptions,
  DisciplineSortValue,
} from "../../constants/disciplineSorter.options";
import {
  DISCIPLINE_ACADEMIC_RESPONSIBLE_FILTER_LABEL,
  DisciplineAcademicResponsibleFilterValue,
} from "../../constants/disciplineAcademicResponsibleFilter.options";
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";
import { TiDelete } from "react-icons/ti";
import { TbTrash } from "react-icons/tb";
import {
  FilterControls,
  SearchInputControls,
} from "@/shared/types/controls/control.types";
import styles from "./EventDisciplineControls.module.scss";

interface EventDisciplineControlsProps {
  totalCount: number;
  searchControls: SearchInputControls;
  typeFilterControls: FilterControls<DisciplineTypeFilterValue>;
  linkageFilterControls: FilterControls<DisciplineLinkageFilterValue>;
  academicResponsibleFilterControls: FilterControls<DisciplineAcademicResponsibleFilterValue>;
  sorterControls: FilterControls<DisciplineSortValue>;
  selectedCount: number;
  onClearSelection: () => void;
  onBulkDelete?: () => void;
  canDelete?: boolean;
}

const EventDisciplineControls: React.FC<EventDisciplineControlsProps> = ({
  totalCount,
  searchControls,
  typeFilterControls,
  linkageFilterControls,
  academicResponsibleFilterControls,
  sorterControls,
  selectedCount,
  onClearSelection,
  onBulkDelete,
  canDelete,
}) => (
  <div className={styles.controls}>
    <div className={styles.toolbar}>
      <div className={styles.toolbarLeft}>
        <SearchDynamicInputField
          value={searchControls.search}
          onChange={searchControls.onSearchChange}
          placeholder="Buscar disciplinas..."
          inputSize="md"
          variant="filled"
          className={styles.searchField}
        />

        <SelectDropdown
          options={disciplineTypeFilterOptions}
          selected={typeFilterControls.selected}
          onChange={withDefinedOnly(typeFilterControls.onChange)}
          placeholder="Tipo"
          size="md"
          variant="none"
        />

        <SelectDropdown
          options={disciplineLinkageFilterOptions}
          selected={linkageFilterControls.selected}
          onChange={withDefinedOnly(linkageFilterControls.onChange)}
          placeholder="Vinculação"
          size="md"
          variant="none"
        />

        <SelectDropdown
          options={disciplineSorterOptions}
          selected={sorterControls.selected}
          onChange={withDefinedOnly(sorterControls.onChange)}
          placeholder="Ordenar"
          size="md"
          variant="none"
        />
      </div>

      <div className={styles.toolbarRight}>
        <span className={styles.totalCount}>
          {totalCount} disciplina{totalCount === 1 ? "" : "s"}
        </span>
      </div>
    </div>

    {academicResponsibleFilterControls.selected === "missing" && (
      <div className={styles.activeFiltersRow}>
        <BasePillCard
          label={DISCIPLINE_ACADEMIC_RESPONSIBLE_FILTER_LABEL.missing}
          icon={<LuUserX size={14} />}
          background="#ffe5e5"
          color="#de1212"
          onCancel={() => academicResponsibleFilterControls.onChange("all")}
        />
      </div>
    )}

    {selectedCount > 0 && (
      <div className={styles.selectRow}>
        <div className={styles.selectionSummary}>
          <span className={styles.selectionCount}>
            {selectedCount} selecionado{selectedCount === 1 ? "" : "s"}
          </span>
          {canDelete && (
            <Button
              variant="filled"
              scheme="danger"
              size="sm"
              leftIcon={TbTrash}
              onClick={onBulkDelete}
            >
              Excluir ({selectedCount})
            </Button>
          )}
          <Button
            variant="glass"
            scheme="primary"
            size="sm"
            rightIcon={TiDelete}
            onClick={onClearSelection}
          >
            Cancelar
          </Button>
        </div>
      </div>
    )}
  </div>
);

export default EventDisciplineControls;
