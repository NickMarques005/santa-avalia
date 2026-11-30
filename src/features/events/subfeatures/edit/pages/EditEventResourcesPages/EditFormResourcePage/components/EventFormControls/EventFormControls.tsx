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
import { LuArchive, LuArchiveRestore, LuGlobe, LuTrash2 } from "react-icons/lu";
import { FilterControls, SearchInputControls, ViewToggleControls } from "@/shared/types/controls/control.types";
import SelectionModeBar from "@/shared/components/composition/action-bar/SelectionModeBar";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import type { SelectionModeControls } from "@/shared/components/composition/action-bar/SelectionModeBar";
import FilterSheet, {
  FilterSheetSection,
  FilterSheetSelect,
  FilterSheetTrigger,
} from "@/shared/components/composition/control/FilterSheet";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";
import FormLinksButtonLink from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/components/FormLinksButtonLink";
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
  publishMode?: SelectionModeControls;
  // Modo "desarquivar vários" — ausente = sem o botão (sem permissão ou sem arquivados)
  restoreMode?: SelectionModeControls;
  // Lixeira de formulários do evento — ausente = sem o botão (sem permissão)
  binPath?: string;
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
  restoreMode,
  binPath,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const isModeActive = !!publishMode?.isActive || !!restoreMode?.isActive;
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
          singularLabel="formulário"
          pluralLabel="formulários"
          selectedCount={publishMode.selectedCount}
          selectableCount={publishMode.selectableCount}
          isRunning={publishMode.isRunning}
          onConfirm={publishMode.onConfirm}
          onCancel={publishMode.onCancel}
        />
      )}

      {restoreMode?.isActive && (
        <SelectionModeBar
          actionVerb="desarquivar"
          actionLabel="Desarquivar"
          actionIcon={LuArchiveRestore}
          singularLabel="formulário"
          pluralLabel="formulários"
          selectedCount={restoreMode.selectedCount}
          selectableCount={restoreMode.selectableCount}
          isRunning={restoreMode.isRunning}
          onConfirm={restoreMode.onConfirm}
          onCancel={restoreMode.onCancel}
        />
      )}

      {!isModeActive && selectedCount > 0 && (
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
                Mover para lixeira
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
    const filters = [statusFilterControls, projectFilterControls];
    const activeFilterCount = filters.filter((c) => c.selected !== "all").length;

    return (
      <div className={styles.controls}>
        <SearchDynamicInputField
          value={searchControls.search}
          onChange={searchControls.onSearchChange}
          placeholder="Buscar por título, descrição ou código..."
          inputSize="md"
          variant="filled"
          className={styles.searchFieldMobile}
        />

        <div className={styles.mobileActions}>
          <FilterSheetTrigger
            onOpen={filterSheet.open}
            activeCount={activeFilterCount}
          />
          <span className={styles.totalCount}>
            {totalCount} formulário{totalCount === 1 ? "" : "s"}
          </span>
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
            {restoreMode && !restoreMode.isActive && (
              <Button
                variant="outline"
                scheme="neutral"
                iconOnly
                leftIcon={LuArchiveRestore}
                aria-label="Desarquivar vários"
                onClick={restoreMode.onEnter}
              />
            )}
            {binPath && (
              <ButtonLink to={binPath} variant="outline" scheme="neutral" iconOnly leftIcon={LuTrash2} aria-label="Lixeira" />
            )}
            <EventFormViewToggle
              selected={viewToggleControls.selected}
              onChange={viewToggleControls.onChange}
            />
          </div>
        </div>

        <FilterSheet
          subject="Formulários"
          open={filterSheet.isOpen}
          onClose={filterSheet.close}
          onReset={() => filters.forEach((c) => c.reset?.())}
          resetDisabled={activeFilterCount === 0}
        >
          <FilterSheetSection title="Status">
            <FilterSheetSelect
              options={formStatusFilterOptions}
              selected={statusFilterControls.selected}
              onChange={withDefinedOnly(statusFilterControls.onChange)}
            />
          </FilterSheetSection>
          <FilterSheetSection title="Projeto">
            <FilterSheetSelect
              options={projectOptions}
              selected={projectFilterControls.selected}
              onChange={withDefinedOnly(projectFilterControls.onChange)}
            />
          </FilterSheetSection>
          <FilterSheetSection title="Ordenar por">
            <FilterSheetSelect
              options={formSorterOptions}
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
          {restoreMode && !restoreMode.isActive && (
            <Button
              variant="outline"
              scheme="neutral"
              size="sm"
              leftIcon={LuArchiveRestore}
              onClick={restoreMode.onEnter}
            >
              Desarquivar vários
            </Button>
          )}
          {binPath && (
            <ButtonLink to={binPath} variant="outline" scheme="neutral" size="sm" leftIcon={LuTrash2}>
              Lixeira
            </ButtonLink>
          )}
          <EventFormViewToggle
            selected={viewToggleControls.selected}
            onChange={viewToggleControls.onChange}
          />
        </div>
      </div>

      {extras}
    </div>
  );
};

export default EventFormControls;