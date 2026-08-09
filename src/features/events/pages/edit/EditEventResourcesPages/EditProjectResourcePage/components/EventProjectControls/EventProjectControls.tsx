import React from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import {
  projectStatusFilterOptions,
  ProjectStatusFilterValue,
} from "../../constants/projectStatusFilter.options";
import { projectSorterOptions } from "../../constants/projectSorter.options";
import {
  ProjectSortValue,
  ProjectViewType,
} from "../../hooks/useEventProjectControls";
import EventProjectViewToggle from "../EventProjectViewToggle/EventProjectViewToggle";
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";
import { TiDelete } from "react-icons/ti";
import {
  FilterControls,
  SearchInputControls,
  ViewToggleControls,
} from "@/shared/types/controls/control.types";
import styles from "./EventProjectControls.module.scss";

interface EventProjectControlsProps {
  totalCount: number;
  searchControls: SearchInputControls;
  statusFilterControls: FilterControls<ProjectStatusFilterValue>;
  disciplineFilterControls: FilterControls<string>;
  disciplineOptions: { label: string; value: string }[];
  sorterControls: FilterControls<ProjectSortValue>;
  viewToggleControls: ViewToggleControls<ProjectViewType>;
  selectedCount: number;
  onClearSelection: () => void;
}

const EventProjectControls: React.FC<EventProjectControlsProps> = ({
  totalCount,
  searchControls,
  statusFilterControls,
  disciplineFilterControls,
  disciplineOptions,
  sorterControls,
  viewToggleControls,
  selectedCount,
  onClearSelection,
}) => (
  <div className={styles.controls}>
    <div className={styles.toolbar}>
      <div className={styles.toolbarLeft}>
        <SearchDynamicInputField
          value={searchControls.search}
          onChange={searchControls.onSearchChange}
          placeholder="Buscar por nome, equipe ou descrição..."
          inputSize="md"
          variant="filled"
          className={styles.searchField}
        />

        <SelectDropdown
          options={projectStatusFilterOptions}
          selected={statusFilterControls.selected}
          onChange={withDefinedOnly(statusFilterControls.onChange)}
          placeholder="Status"
          size="md"
          variant="none"
        />

        <SelectDropdown
          options={disciplineOptions}
          selected={disciplineFilterControls.selected}
          onChange={withDefinedOnly(disciplineFilterControls.onChange)}
          placeholder="Disciplina"
          size="md"
          variant="none"
        />

        <SelectDropdown
          options={projectSorterOptions}
          selected={sorterControls.selected}
          onChange={withDefinedOnly(sorterControls.onChange)}
          placeholder="Ordenar"
          size="md"
          variant="none"
        />
      </div>

      <div className={styles.toolbarRight}>
        <span className={styles.totalCount}>{totalCount} projetos</span>
        <EventProjectViewToggle
          selected={viewToggleControls.selected}
          onChange={viewToggleControls.onChange}
        />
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

export default EventProjectControls;
