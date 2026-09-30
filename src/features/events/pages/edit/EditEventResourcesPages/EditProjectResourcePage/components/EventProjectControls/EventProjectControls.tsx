import React from "react";
import { LuTriangleAlert } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import BasePillCard from "@/shared/components/display/card/_base/BasePillCard";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import {
  projectPublishFilterOptions,
  ProjectPublishFilterValue,
} from "../../constants/projectPublishFilter.options";
import {
  projectScheduleFilterOptions,
  ProjectScheduleFilterValue,
} from "../../constants/projectScheduleFilter.options";
import { projectSorterOptions } from "../../constants/projectSorter.options";
import {
  ProjectAttentionFilterValue,
  ProjectSortValue,
  ProjectViewType,
} from "../../hooks/useEventProjectControls";
import EventProjectViewToggle from "../EventProjectViewToggle/EventProjectViewToggle";
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";
import { TiDelete } from "react-icons/ti";
import { LuArchive, LuGlobe, LuTrash2 } from "react-icons/lu";
import {
  FilterControls,
  SearchInputControls,
  ViewToggleControls,
} from "@/shared/types/controls/control.types";
import ResourcePublishSelectionBar from "@/features/events/components/ResourcePublishSelectionBar";
import type { ResourcePublishModeControls } from "@/features/events/components/ResourcePublishSelectionBar/types";
import styles from "./EventProjectControls.module.scss";

interface EventProjectControlsProps {
  totalCount: number;
  searchControls: SearchInputControls;
  publishFilterControls: FilterControls<ProjectPublishFilterValue>;
  scheduleFilterControls: FilterControls<ProjectScheduleFilterValue>;
  disciplineFilterControls: FilterControls<string>;
  disciplineOptions: { label: string; value: string }[];
  sorterControls: FilterControls<ProjectSortValue>;
  viewToggleControls: ViewToggleControls<ProjectViewType>;
  attentionFilterControls: FilterControls<ProjectAttentionFilterValue>;
  selectedCount: number;
  onClearSelection: () => void;
  onArchiveSelected?: () => void;
  onDeleteSelected?: () => void;
  // Modo "publicar vários" (só para quem pode gerenciar recursos) — ausente = sem o botão.
  publishMode?: ResourcePublishModeControls;
}

const EventProjectControls: React.FC<EventProjectControlsProps> = ({
  totalCount,
  searchControls,
  publishFilterControls,
  scheduleFilterControls,
  disciplineFilterControls,
  disciplineOptions,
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
          placeholder="Buscar por nome, equipe ou descrição..."
          inputSize="md"
          variant="filled"
          className={styles.searchField}
        />

        <SelectDropdown
          options={projectPublishFilterOptions}
          selected={publishFilterControls.selected}
          onChange={withDefinedOnly(publishFilterControls.onChange)}
          placeholder="Publicação"
          size="md"
          variant="none"
        />

        <SelectDropdown
          options={projectScheduleFilterOptions}
          selected={scheduleFilterControls.selected}
          onChange={withDefinedOnly(scheduleFilterControls.onChange)}
          placeholder="Agendamento"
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
        <EventProjectViewToggle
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
        singularLabel="projeto"
        pluralLabel="projetos"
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

export default EventProjectControls;
