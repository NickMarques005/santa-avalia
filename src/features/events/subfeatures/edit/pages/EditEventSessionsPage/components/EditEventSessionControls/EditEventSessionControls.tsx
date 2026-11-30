import React from "react";
import clsx from "clsx";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";
import { sessionStatusFilterOptions } from "../../constants/sessionStatusFilter.options";
import styles from "./EditEventSessionControls.module.scss";
import { EditEventSessionControlsProps } from "./types";

// Fase 1 (client-side, restrito à página atual) — ver useSessionsFilterControls.ts
// e progress/RDN-3K-sessions-page-redesign-backend-sync.md item 1.
const EditEventSessionControls: React.FC<EditEventSessionControlsProps> = ({
  searchControls,
  statusFilterControls,
  resultCount,
  totalCount,
  isFilterActive,
  className,
}) => (
  <div className={clsx(styles.controls, className)}>
    <SearchDynamicInputField
      value={searchControls.search}
      onChange={searchControls.onSearchChange}
      placeholder="Buscar sessões..."
      inputSize="md"
      variant="filled"
      className={styles.searchField}
    />

    <SelectDropdown
      options={sessionStatusFilterOptions}
      selected={statusFilterControls.selected}
      onChange={withDefinedOnly(statusFilterControls.onChange)}
      placeholder="Status"
      variant="none"
    />

    {isFilterActive && (
      <span className={styles.resultCount}>
        {resultCount} de {totalCount} nesta página
      </span>
    )}
  </div>
);

export default EditEventSessionControls;
