import React from "react";
import { LuDownload } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import FilterSheet, {
  FilterSheetSection,
  FilterSheetSelect,
  FilterSheetTrigger,
} from "@/shared/components/composition/control/FilterSheet";
import { evaluationStatusDropdownOptions } from "@/features/evaluations/constants/evaluationStatusDropdown.options";
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";
import {
  FilterControls,
  SearchInputControls,
  ViewToggleControls,
} from "@/shared/types/controls/control.types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";
import { evaluationFlagFilterOptions } from "../../constants/evaluationFlagFilter.options";
import { evaluationSorterOptions } from "../../constants/evaluationSorter.options";
import EventEvaluationViewToggle from "../EventEvaluationViewToggle/EventEvaluationViewToggle";
import {
  EventEvaluationFlagFilterValue,
  EventEvaluationSortValue,
  EventEvaluationStatusFilterValue,
  EventEvaluationViewType,
} from "../../types/event-evaluation.types";
import ActiveFilterPills from "@/shared/components/filter/ActiveFilterPills";
import type { ActiveFilterPill } from "@/shared/components/filter/ActiveFilterPills/types";
import styles from "./EventEvaluationControls.module.scss";

interface EventEvaluationControlsProps {
  totalCount: number;
  searchControls: SearchInputControls;
  statusFilterControls: FilterControls<EventEvaluationStatusFilterValue>;
  flagFilterControls: FilterControls<EventEvaluationFlagFilterValue>;
  projectFilterControls: FilterControls<string>;
  projectOptions: { label: string; value: string }[];
  evaluatorFilterControls: FilterControls<string>;
  evaluatorOptions: { label: string; value: string }[];
  sorterControls: FilterControls<EventEvaluationSortValue>;
  viewToggleControls: ViewToggleControls<EventEvaluationViewType>;
  // Exporta (CSV) o recorte filtrado atual — ausente = sem o botão.
  onExport?: () => void;
  // Filtros vindos da URL (ex.: "Minhas avaliações") — pills removíveis abaixo da barra.
  activeFilters?: ActiveFilterPill[];
}

// as opções trazem rótulos pensados pro dropdown ("Todos os projetos"); no sheet a seção já dá o contexto
const withAllLabel = <T extends string>(options: { value: T; label: string }[]) =>
  options.map((o) => (o.value === "all" ? { ...o, label: "Todos" } : o));

const EventEvaluationControls: React.FC<EventEvaluationControlsProps> = ({
  totalCount,
  searchControls,
  statusFilterControls,
  flagFilterControls,
  projectFilterControls,
  projectOptions,
  evaluatorFilterControls,
  evaluatorOptions,
  sorterControls,
  viewToggleControls,
  onExport,
  activeFilters = [],
}) => {
  const { isMobileLargeDown } = useResponsive();
  const filterSheet = useSimpleToggle(false);
  const pills = activeFilters.length > 0 && (
    <ActiveFilterPills filters={activeFilters} />
  );
  const totalLabel = `${totalCount} avaliaç${totalCount === 1 ? "ão" : "ões"}`;

  if (isMobileLargeDown) {
    // Só busca, contagem e visualização ficam à mostra; filtros e ordenação vão para o sheet
    const filters = [statusFilterControls, flagFilterControls, projectFilterControls, evaluatorFilterControls];
    const activeFilterCount = filters.filter((c) => c.selected !== "all").length;

    return (
      <div className={styles.controls}>
        <SearchDynamicInputField
          value={searchControls.search}
          onChange={searchControls.onSearchChange}
          placeholder="Buscar por projeto, formulário ou avaliador..."
          inputSize="md"
          variant="filled"
          className={styles.searchFieldMobile}
        />

        <div className={styles.mobileActions}>
          <FilterSheetTrigger onOpen={filterSheet.open} activeCount={activeFilterCount} />
          <span className={styles.totalCount}>{totalLabel}</span>
          <div className={styles.mobileActionsRight}>
            {onExport && (
              <Button
                variant="outline"
                scheme="neutral"
                iconOnly
                leftIcon={LuDownload}
                aria-label="Exportar avaliações"
                onClick={onExport}
              />
            )}
            <EventEvaluationViewToggle
              selected={viewToggleControls.selected}
              onChange={viewToggleControls.onChange}
            />
          </div>
        </div>

        <FilterSheet
          subject="Avaliações"
          open={filterSheet.isOpen}
          onClose={filterSheet.close}
          onReset={() => filters.forEach((c) => c.reset?.())}
          resetDisabled={activeFilterCount === 0}
        >
          <FilterSheetSection title="Status">
            <FilterSheetSelect
              options={evaluationStatusDropdownOptions}
              selected={statusFilterControls.selected}
              onChange={withDefinedOnly(statusFilterControls.onChange)}
            />
          </FilterSheetSection>
          <FilterSheetSection title="Situação">
            <FilterSheetSelect
              options={withAllLabel(evaluationFlagFilterOptions)}
              selected={flagFilterControls.selected}
              onChange={withDefinedOnly(flagFilterControls.onChange)}
            />
          </FilterSheetSection>
          <FilterSheetSection title="Projeto">
            <FilterSheetSelect
              options={withAllLabel(projectOptions)}
              selected={projectFilterControls.selected}
              onChange={withDefinedOnly(projectFilterControls.onChange)}
            />
          </FilterSheetSection>
          <FilterSheetSection title="Avaliador">
            <FilterSheetSelect
              options={withAllLabel(evaluatorOptions)}
              selected={evaluatorFilterControls.selected}
              onChange={withDefinedOnly(evaluatorFilterControls.onChange)}
            />
          </FilterSheetSection>
          <FilterSheetSection title="Ordenar por">
            <FilterSheetSelect
              options={evaluationSorterOptions}
              selected={sorterControls.selected}
              onChange={withDefinedOnly(sorterControls.onChange)}
            />
          </FilterSheetSection>
        </FilterSheet>
        {pills}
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
            placeholder="Buscar por projeto, formulário ou avaliador..."
            inputSize="md"
            variant="filled"
            className={styles.searchField}
          />

          <SelectDropdown
            options={evaluationStatusDropdownOptions}
            selected={statusFilterControls.selected}
            onChange={withDefinedOnly(statusFilterControls.onChange)}
            placeholder="Status"
            size="md"
            variant="none"
          />

          <SelectDropdown
            options={evaluationFlagFilterOptions}
            selected={flagFilterControls.selected}
            onChange={withDefinedOnly(flagFilterControls.onChange)}
            placeholder="Situação"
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
            options={evaluatorOptions}
            selected={evaluatorFilterControls.selected}
            onChange={withDefinedOnly(evaluatorFilterControls.onChange)}
            placeholder="Avaliador"
            size="md"
            variant="none"
          />

          <SelectDropdown
            options={evaluationSorterOptions}
            selected={sorterControls.selected}
            onChange={withDefinedOnly(sorterControls.onChange)}
            placeholder="Ordenar"
            size="md"
            variant="none"
          />
        </div>

        <div className={styles.toolbarRight}>
          <span className={styles.totalCount}>{totalLabel}</span>
          {onExport && (
            <Button variant="outline" scheme="neutral" size="sm" leftIcon={LuDownload} onClick={onExport}>
              Exportar
            </Button>
          )}
          <EventEvaluationViewToggle
            selected={viewToggleControls.selected}
            onChange={viewToggleControls.onChange}
          />
        </div>
      </div>
      {pills}
    </div>
  );
};

export default EventEvaluationControls;
