import React from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
import BasePillCard from "@/shared/components/display/card/_base/BasePillCard";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import {
  resourceTypeFilterOptions,
  ResourceTypeFilterValue,
} from "../../constants/resourceTypeFilter.options";
import { resourcesSorterOptions } from "../../constants/resourcesSorter.options";
import {
  ResourcesAttentionFilterValue,
  ResourcesTableSortValue,
  ResourcesTableViewType,
} from "../../hooks/useEventResourcesControls";
import EventResourcesViewToggle from "../EventResourceViewToggle";
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";
import { TiDelete } from "react-icons/ti";
import { LuTrash2, LuTriangleAlert } from "react-icons/lu";
import styles from "./EventResourceControls.module.scss";
import { FilterControls, SearchInputControls, ViewToggleControls } from "@/shared/types/controls/control.types";

interface EventResourceControlsProps {
  totalCount: number;
  searchControls: SearchInputControls;
  typeFilterControls: FilterControls<ResourceTypeFilterValue>;
  typeOptions?: typeof resourceTypeFilterOptions;
  sorterControls: FilterControls<ResourcesTableSortValue>;
  viewToggleControls: ViewToggleControls<ResourcesTableViewType>;
  attentionFilterControls: FilterControls<ResourcesAttentionFilterValue>;
  selectedCount: number;
  onClearSelection: () => void;
  onDeleteSelected?: () => void;
}

const EventResourceControls: React.FC<EventResourceControlsProps> = ({
  totalCount,
  searchControls,
  typeFilterControls,
  typeOptions = resourceTypeFilterOptions,
  sorterControls,
  viewToggleControls,
  attentionFilterControls,
  selectedCount,
  onClearSelection,
  onDeleteSelected,
}) => (
  <div className={styles.controls}>
    <div className={styles.toolbar}>
      <div className={styles.toolbarLeft}>
        <SearchDynamicInputField
          value={searchControls.search}
          onChange={searchControls.onSearchChange}
          placeholder="Buscar recursos por nome, tipo, status ou descrição..."
          inputSize="md"
          variant="filled"
          className={styles.searchField}
        />

        <SelectDropdown
          options={typeOptions}
          selected={typeFilterControls.selected}
          onChange={withDefinedOnly(typeFilterControls.onChange)}
          placeholder="Tipo"
          size="md"
          variant="none"
        />

        <SelectDropdown
          options={resourcesSorterOptions}
          selected={sorterControls.selected}
          onChange={withDefinedOnly(sorterControls.onChange)}
          placeholder="Ordenar"
          size="md"
          variant="none"
        />
      </div>

      <div className={styles.toolbarRight}>
        <span className={styles.totalCount}>{totalCount} recursos</span>
        <EventResourcesViewToggle
          selected={viewToggleControls.selected}
          onChange={viewToggleControls.onChange}
        />
      </div>
    </div>

    {attentionFilterControls.selected === "attention" && (
      <div className={styles.activeFiltersRow}>
        <BasePillCard
          label="Em atenção"
          icon={<LuTriangleAlert size={14} />}
          background="#fef3c7"
          color="#b45309"
          onCancel={() => attentionFilterControls.onChange("all")}
        />
      </div>
    )}

    {selectedCount > 0 && (
      <div className={styles.selectRow}>
        <div className={styles.selectionSummary}>
          <span className={styles.selectionCount}>
            {selectedCount} selecionado{selectedCount === 1 ? "" : "s"}
          </span>
          {onDeleteSelected && (
            <Button
              variant="outline"
              scheme="danger"
              size="sm"
              leftIcon={LuTrash2}
              onClick={onDeleteSelected}
            >
              Excluir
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

export default EventResourceControls;
