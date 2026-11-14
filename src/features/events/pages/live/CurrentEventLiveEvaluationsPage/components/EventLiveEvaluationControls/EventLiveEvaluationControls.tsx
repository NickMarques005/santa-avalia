import React, { useMemo } from "react";
import {
  LuCalendarClock,
  LuChevronsDownUp,
  LuChevronsUpDown,
  LuFilter,
  LuFilterX,
  LuFolder,
  LuGraduationCap,
} from "react-icons/lu";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionsGroup from "@/shared/components/composition/control/ActionsGroup";
import SearchWrap from "@/shared/components/composition/control/SearchWrap";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import ToolbarGroup from "@/shared/components/composition/toolbar/ToolbarGroup";
import FilterSheet, {
  FilterSheetSection,
  FilterSheetSelect,
  FilterSheetTrigger,
} from "@/shared/components/composition/control/FilterSheet";
import ActiveFilterPills from "@/shared/components/filter/ActiveFilterPills";
import type { ActiveFilterPill } from "@/shared/components/filter/ActiveFilterPills/types";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { liveEvaluationStatusFilterOptions } from "@/features/events/constants/liveEvaluationControls.options";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import type { EventLiveEvaluationControlsProps } from "./types";
import styles from "./EventLiveEvaluationControls.module.scss";

// Busca e expandir ficam à mostra; status/sessão/disciplina vão para o painel "Filtros" (o mesmo no desktop e no
// mobile) e, quando ativos, viram pills removíveis — junto dos atalhos vindos da URL (projeto/avaliação). Sem seletor
// Minhas/Todas: as próprias avaliações têm rota dedicada (Minhas avaliações).
const EventLiveEvaluationControls: React.FC<EventLiveEvaluationControlsProps> = ({
  searchControls,
  statusFilterControls,
  disciplineFilterControls,
  sessionFilterControls,
  facets,
  urlFilters,
  isFilterActive,
  onClearFilters,
  allExpanded,
  onToggleExpandAll,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const filterSheet = useSimpleToggle(false);

  const disciplineOptions = useMemo<SelectDropdownOption<string>[]>(
    () => (facets?.disciplines ?? []).map((d) => ({ value: d.id, label: d.name, icon: LuGraduationCap })),
    [facets?.disciplines],
  );

  const sessionOptions = useMemo<SelectDropdownOption<string>[]>(
    () => (facets?.sessions ?? []).map((s) => ({ value: s.id, label: s.title, icon: LuCalendarClock })),
    [facets?.sessions],
  );

  const labelOf = (options: SelectDropdownOption<string>[], value?: string) =>
    options.find((option) => option.value === value)?.label;

  const statusLabel =
    statusFilterControls.selected && statusFilterControls.selected !== "all"
      ? labelOf(liveEvaluationStatusFilterOptions, statusFilterControls.selected)
      : undefined;
  const sessionLabel = labelOf(sessionOptions, sessionFilterControls.selected);
  const disciplineLabel = labelOf(disciplineOptions, disciplineFilterControls.selected);

  // Contador do botão "Filtros" = só o que se escolhe dentro do painel; os atalhos da URL entram só como pills.
  const sheetFilters: ActiveFilterPill[] = [
    ...(statusLabel
      ? [{ id: "status", label: `Status: ${statusLabel}`, icon: <LuFilter size={14} />, onCancel: () => statusFilterControls.onChange("all") }]
      : []),
    ...(sessionLabel
      ? [{ id: "session", label: `Sessão: ${sessionLabel}`, icon: <LuCalendarClock size={14} />, onCancel: () => sessionFilterControls.onChange(undefined) }]
      : []),
    ...(disciplineLabel
      ? [{ id: "discipline", label: `Disciplina: ${disciplineLabel}`, icon: <LuGraduationCap size={14} />, onCancel: () => disciplineFilterControls.onChange(undefined) }]
      : []),
  ];
  const activeFilters: ActiveFilterPill[] = [
    ...(urlFilters ?? []).map((filter) => ({
      id: `url-${filter.label}`,
      label: filter.label,
      icon: <LuFolder size={14} />,
      onCancel: filter.onClear,
    })),
    ...sheetFilters,
  ];

  const searchField = (
    <SearchDynamicInputField
      value={searchControls.search}
      onChange={searchControls.onSearchChange}
      placeholder="Buscar projeto, formulário, avaliador..."
      variant="outlined"
      inputSize="md"
      showClear
    />
  );

  const filterTrigger = <FilterSheetTrigger onOpen={filterSheet.open} activeCount={sheetFilters.length} />;

  return (
    <div className={styles.wrapper}>
      {isMobileLargeDown ? (
        <ToolbarRow wrap>
          <ToolbarGroup wrap>
            <SearchWrap maxWidth="100%" minWidth="0">
              {searchField}
            </SearchWrap>
          </ToolbarGroup>
          <ActionsGroup pushRight gap="sm">
            {filterTrigger}
            <Button
              type="button"
              iconOnly
              leftIcon={allExpanded ? LuChevronsDownUp : LuChevronsUpDown}
              variant="ghost"
              scheme="neutral"
              aria-label={allExpanded ? "Recolher tudo" : "Expandir tudo"}
              onClick={onToggleExpandAll}
            />
          </ActionsGroup>
        </ToolbarRow>
      ) : (
        <ToolbarRow spacingContent wrap>
          <ToolbarGroup wrap grow>
            <SearchWrap maxWidth="340px" minWidth="220px">
              {searchField}
            </SearchWrap>
          </ToolbarGroup>

          <ActionsGroup pushRight gap="sm">
            {filterTrigger}
            <Button
              type="button"
              leftIcon={allExpanded ? LuChevronsDownUp : LuChevronsUpDown}
              variant="ghost"
              scheme="neutral"
              onClick={onToggleExpandAll}
            >
              {allExpanded ? "Recolher tudo" : "Expandir tudo"}
            </Button>
          </ActionsGroup>
        </ToolbarRow>
      )}

      {activeFilters.length > 0 && (
        <div className={styles.activeFiltersRow}>
          <ActiveFilterPills filters={activeFilters} />
          {isFilterActive && (
            <Button type="button" leftIcon={LuFilterX} variant="ghost" scheme="neutral" size="sm" onClick={onClearFilters}>
              Limpar filtros
            </Button>
          )}
        </div>
      )}

      <FilterSheet
        subject="Avaliações"
        open={filterSheet.isOpen}
        onClose={filterSheet.close}
        onReset={onClearFilters}
        resetDisabled={!isFilterActive}
      >
        <FilterSheetSection title="Status">
          <FilterSheetSelect
            options={liveEvaluationStatusFilterOptions}
            selected={statusFilterControls.selected}
            onChange={statusFilterControls.onChange}
          />
        </FilterSheetSection>
        {sessionOptions.length > 0 && (
          <FilterSheetSection title="Sessão">
            <FilterSheetSelect
              options={sessionOptions}
              selected={sessionFilterControls.selected}
              onChange={sessionFilterControls.onChange}
              allLabel="Todas as sessões"
            />
          </FilterSheetSection>
        )}
        {disciplineOptions.length > 0 && (
          <FilterSheetSection title="Disciplina">
            <FilterSheetSelect
              options={disciplineOptions}
              selected={disciplineFilterControls.selected}
              onChange={disciplineFilterControls.onChange}
              allLabel="Todas as disciplinas"
            />
          </FilterSheetSection>
        )}
      </FilterSheet>
    </div>
  );
};

export default EventLiveEvaluationControls;
