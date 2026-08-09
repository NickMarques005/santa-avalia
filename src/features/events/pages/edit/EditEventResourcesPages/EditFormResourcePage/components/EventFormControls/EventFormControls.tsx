import React from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import { formStatusFilterOptions } from "../../constants/formStatusFilter.options";
import { formSorterOptions } from "../../constants/formSorter.options";

import EventFormViewToggle from "../EventFormViewToggle/EventFormViewToggle";
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";
import { TiDelete } from "react-icons/ti";
import { FilterControls, SearchInputControls, ViewToggleControls } from "@/shared/types/controls/control.types";
import styles from "./EventFormControls.module.scss";
import { EventFormSortValue, EventFormStatusFilterValue, EventFormViewType } from "../../types.ts/event-form.types";

interface EventFormControlsProps {
  totalCount: number;
  searchControls: SearchInputControls;
  statusFilterControls: FilterControls<EventFormStatusFilterValue>;
  projectFilterControls: FilterControls<string>;
  projectOptions: { label: string; value: string }[];
  sorterControls: FilterControls<EventFormSortValue>;
  viewToggleControls: ViewToggleControls<EventFormViewType>;
  selectedCount: number;
  onClearSelection: () => void;
}

const EventFormControls: React.FC<EventFormControlsProps> = ({
  totalCount,
  searchControls,
  statusFilterControls,
  projectFilterControls,
  projectOptions,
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
          placeholder="Buscar por título, descrição ou código..."
          inputSize="md"
          variant="filled"
          className={styles.searchField}
        />

        <SelectDropdown
          options={formStatusFilterOptions}
          selected={statusFilterControls.selected}
          onChange={withDefinedOnly(statusFilterControls.onChange)}
          placeholder="Status"
          size="md"
          variant="none"
        />

        <SelectDropdown
          options={projectOptions}
          selected={projectFilterControls.selected}
          onChange={withDefinedOnly(projectFilterControls.onChange)}
          placeholder="Projeto"
          size="md"
          variant="none"
        />

        <SelectDropdown
          options={formSorterOptions}
          selected={sorterControls.selected}
          onChange={withDefinedOnly(sorterControls.onChange)}
          placeholder="Ordenar"
          size="md"
          variant="none"
        />
      </div>

      <div className={styles.toolbarRight}>
        <span className={styles.totalCount}>
          {totalCount} formulário{totalCount === 1 ? "" : "s"}
        </span>
        <EventFormViewToggle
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

export default EventFormControls;