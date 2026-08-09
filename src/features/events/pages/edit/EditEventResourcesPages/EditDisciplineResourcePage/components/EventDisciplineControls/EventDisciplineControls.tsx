import React from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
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
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";
import { TiDelete } from "react-icons/ti";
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
  sorterControls: FilterControls<DisciplineSortValue>;
  selectedCount: number;
  onClearSelection: () => void;
}

const EventDisciplineControls: React.FC<EventDisciplineControlsProps> = ({
  totalCount,
  searchControls,
  typeFilterControls,
  linkageFilterControls,
  sorterControls,
  selectedCount,
  onClearSelection,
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

    {selectedCount > 0 && (
      <div className={styles.selectRow}>
        <div className={styles.selectionSummary}>
          <span className={styles.selectionCount}>
            {selectedCount} selecionado{selectedCount === 1 ? "" : "s"}
          </span>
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
