import React from "react";
import styles from "./AllProjectsControls.module.scss";
import { AllProjectsControlsProps } from "./types";
import { ProjectSortType } from "@/shared/types/features/project/project-controls.types";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField/SearchDynamicInputField";
import ComboBox from "@/shared/components/overlay/dropdown/ComboBox/ComboBox";
import { MOCK_EVENT_OPTIONS } from "@/shared/mocks/publicProjectsMockData";

// Quando vier do backend: substituir MOCK_EVENT_OPTIONS por fetch paginado
// e passar onSearch para o ComboBox acionar a busca remota.
import { FaArrowDownWideShort } from "react-icons/fa6";
const EVENT_COMBOBOX_OPTIONS = MOCK_EVENT_OPTIONS.map(e => ({
  label: e.label,
  value: e.value
}));
const SORT_OPTIONS: {
  label: string;
  value: ProjectSortType;
}[] = [{
  label: "Mais recente",
  value: "dateDesc"
}, {
  label: "Mais antigo",
  value: "dateAsc"
}, {
  label: "Nome: A → Z",
  value: "nameAsc"
}, {
  label: "Nome: Z → A",
  value: "nameDesc"
}, {
  label: "Maior nota",
  value: "gradeDesc"
}, {
  label: "Menor nota",
  value: "gradeAsc"
}];
const AllProjectsControls: React.FC<AllProjectsControlsProps> = ({
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  selectedEventIds,
  onEventFilterChange
}) => {
  return <div className={styles.controls}>
      <div className={styles.searchRow}>
        <div className={styles.searchWrapper}>
          <SearchDynamicInputField value={searchQuery} onChange={onSearchChange} placeholder="Buscar por nome ou descrição..." variant="filled" inputSize="md" />
        </div>

        <div className={styles.filtersWrapper}>
          {/* Filtro por evento — ComboBox multi-select */}
          <ComboBox options={EVENT_COMBOBOX_OPTIONS} placeholder="Filtrar por evento..." initialSelected={selectedEventIds} allowMultiple onChange={onEventFilterChange} dropdownMaxHeight={260} style={{
          minWidth: 200
        }} />

          <SelectDropdown options={SORT_OPTIONS} selected={sortBy} onChange={onSortChange} iconNode={<FaArrowDownWideShort color="currentColor" />} labelText="Ordenar:" dropdownMaxWidth={220} />
        </div>
      </div>
    </div>;
};
export default AllProjectsControls;