import React from "react";
import { LuTriangleAlert } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import BasePillCard from "@/shared/components/display/card/_base/BasePillCard";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import { formStatusFilterOptions } from "../../constants/formStatusFilter.options";
import { formSorterOptions } from "../../constants/formSorter.options";

import EventFormViewToggle from "../EventFormViewToggle/EventFormViewToggle";
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";
import { TiDelete } from "react-icons/ti";
import { LuArchive, LuGlobe, LuTrash2 } from "react-icons/lu";
import { FilterControls, SearchInputControls, ViewToggleControls } from "@/shared/types/controls/control.types";
import ResourcePublishSelectionBar from "@/features/events/components/ResourcePublishSelectionBar";
import type { ResourcePublishModeControls } from "@/features/events/components/ResourcePublishSelectionBar/types";
import styles from "./EventFormControls.module.scss";
import {
  EventFormAttentionFilterValue,
  EventFormSortValue,
  EventFormStatusFilterValue,
  EventFormViewType,
} from "../../types.ts/event-form.types";

interface EventFormControlsProps {
  totalCount: number;
  searchControls: SearchInputControls;
  statusFilterControls: FilterControls<EventFormStatusFilterValue>;
  projectFilterControls: FilterControls<string>;
  projectOptions: { label: string; value: string }[];
  sorterControls: FilterControls<EventFormSortValue>;
  viewToggleControls: ViewToggleControls<EventFormViewType>;
  attentionFilterControls: FilterControls<EventFormAttentionFilterValue>;
  selectedCount: number;
  onClearSelection: () => void;
  onArchiveSelected?: () => void;
  onDeleteSelected?: () => void;
  // Modo "publicar vários" (só para quem pode gerenciar recursos) — ausente = sem o botão.
  publishMode?: ResourcePublishModeControls;
}

const EventFormControls: React.FC<EventFormControlsProps> = ({
  totalCount,
  searchControls,
  statusFilterControls,
  projectFilterControls,
  projectOptions,
  sorterControls,
  viewToggleControls,
  attentionFilterControls,
  selectedCount,
  onClearSelection,
  onArchiveSelected,
  onDeleteSelected,
  publishMode,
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
        {publishMode && !publishMode.isActive && (
          <Button
            variant="outline"
            scheme="neutral"
            size="sm"
            leftIcon={LuGlobe}
            onClick={publishMode.onEnter}
          >
            Publicar vários
          </Button>
        )}
        <EventFormViewToggle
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

    {publishMode?.isActive && (
      <ResourcePublishSelectionBar
        singularLabel="formulário"
        pluralLabel="formulários"
        selectedCount={publishMode.selectedCount}
        selectableCount={publishMode.selectableCount}
        isPublishing={publishMode.isPublishing}
        onConfirm={publishMode.onConfirm}
        onCancel={publishMode.onCancel}
      />
    )}

    {!publishMode?.isActive && selectedCount > 0 && (
      <div className={styles.selectRow}>
        <div className={styles.selectionSummary}>
          <span className={styles.selectionCount}>
            {selectedCount} selecionado{selectedCount === 1 ? "" : "s"}
          </span>
          {onArchiveSelected && (
            <Button
              variant="outline"
              scheme="neutral"
              size="sm"
              leftIcon={LuArchive}
              onClick={onArchiveSelected}
            >
              Arquivar
            </Button>
          )}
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

export default EventFormControls;