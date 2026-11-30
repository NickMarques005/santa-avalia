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
import SelectionModeBar from "@/shared/components/composition/action-bar/SelectionModeBar";
import type { SelectionModeControls } from "@/shared/components/composition/action-bar/SelectionModeBar";
import FilterSheet, {
  FilterSheetSection,
  FilterSheetSelect,
  FilterSheetTrigger,
} from "@/shared/components/composition/control/FilterSheet";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";
import FormLinksButtonLink from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/components/FormLinksButtonLink";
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
  publishMode?: SelectionModeControls;
}

// as opções trazem o rótulo "Publicação: todos" (pensado para o dropdown); no sheet a seção já dá o contexto
const withAllLabel = <T extends string>(
  options: { value: T; label: string }[],
) => options.map((o) => (o.value === "all" ? { ...o, label: "Todos" } : o));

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
}) => {
  const { isMobileLargeDown } = useResponsive();
  const filterSheet = useSimpleToggle(false);

  const extras = (
    <>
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
        <SelectionModeBar
          actionVerb="publicar"
          actionLabel="Publicar"
          actionIcon={LuGlobe}
          singularLabel="projeto"
          pluralLabel="projetos"
          selectedCount={publishMode.selectedCount}
          selectableCount={publishMode.selectableCount}
          isRunning={publishMode.isRunning}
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
    </>
  );

  if (isMobileLargeDown) {
    // Só busca, contagem e visualização ficam à mostra; filtros e ordenação vão para o sheet
    const filters = [
      publishFilterControls,
      scheduleFilterControls,
      disciplineFilterControls,
    ];
    const activeFilterCount = filters.filter(
      (c) => c.selected !== "all",
    ).length;

    return (
      <div className={styles.controls}>
        <SearchDynamicInputField
          value={searchControls.search}
          onChange={searchControls.onSearchChange}
          placeholder="Buscar por nome, equipe ou descrição..."
          inputSize="md"
          variant="filled"
          className={styles.searchFieldMobile}
        />

        <div className={styles.mobileActions}>
          <FilterSheetTrigger
            onOpen={filterSheet.open}
            activeCount={activeFilterCount}
          />
          <span className={styles.totalCount}>{totalCount} projetos</span>
          <div className={styles.mobileActionsRight}>
            <FormLinksButtonLink iconOnly />
            {publishMode && !publishMode.isActive && (
              <Button
                variant="outline"
                scheme="neutral"
                iconOnly
                leftIcon={LuGlobe}
                aria-label="Publicar vários"
                onClick={publishMode.onEnter}
              />
            )}
            <EventProjectViewToggle
              selected={viewToggleControls.selected}
              onChange={viewToggleControls.onChange}
            />
          </div>
        </div>

        <FilterSheet
          subject="Projetos"
          open={filterSheet.isOpen}
          onClose={filterSheet.close}
          onReset={() => filters.forEach((c) => c.reset?.())}
          resetDisabled={activeFilterCount === 0}
        >
          <FilterSheetSection title="Publicação">
            <FilterSheetSelect
              options={withAllLabel(projectPublishFilterOptions)}
              selected={publishFilterControls.selected}
              onChange={withDefinedOnly(publishFilterControls.onChange)}
            />
          </FilterSheetSection>
          <FilterSheetSection title="Agendamento">
            <FilterSheetSelect
              options={withAllLabel(projectScheduleFilterOptions)}
              selected={scheduleFilterControls.selected}
              onChange={withDefinedOnly(scheduleFilterControls.onChange)}
            />
          </FilterSheetSection>
          <FilterSheetSection title="Disciplina">
            <FilterSheetSelect
              options={disciplineOptions}
              selected={disciplineFilterControls.selected}
              onChange={withDefinedOnly(disciplineFilterControls.onChange)}
            />
          </FilterSheetSection>
          <FilterSheetSection title="Ordenar por">
            <FilterSheetSelect
              options={projectSorterOptions}
              selected={sorterControls.selected}
              onChange={withDefinedOnly(sorterControls.onChange)}
            />
          </FilterSheetSection>
        </FilterSheet>

        {extras}
      </div>
    );
  }

  return (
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
          <FormLinksButtonLink />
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

      {extras}
    </div>
  );
};

export default EventProjectControls;
