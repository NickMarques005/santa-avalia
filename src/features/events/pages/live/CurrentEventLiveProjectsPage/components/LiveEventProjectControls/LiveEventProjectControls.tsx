import React, { useMemo } from "react";
import {
  LuArrowUpDown,
  LuCalendarClock,
  LuFilter,
  LuFilterX,
  LuGraduationCap,
  LuSettings2,
} from "react-icons/lu";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup/index";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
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
import {
  liveProjectScopeOptions,
  liveProjectSorterOptions,
  liveProjectStateFilterOptions,
} from "@/features/events/constants/liveProjectControls.options";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import type { LiveProjectSortType } from "@/features/events/types/event.live.project.types";
import LiveEventProjectSummaryBar from "./components/LiveEventProjectSummaryBar/LiveEventProjectSummaryBar";
import type { LiveEventProjectControlsProps } from "./types";
import styles from "./LiveEventProjectControls.module.scss";

// Busca, escopo e ordenação ficam à mostra; disciplina/sessão/status vão para o painel "Filtros" (o mesmo no desktop e
// no mobile) e, quando ativos, viram pills removíveis — em vez de uma fileira de dropdowns.
const LiveEventProjectControls: React.FC<LiveEventProjectControlsProps> = ({
  scopeControls,
  searchControls,
  disciplineFilterControls,
  sessionFilterControls,
  targetPills,
  stateFilterControls,
  sorterControls,
  facets,
  summary,
  isFilterActive,
  onClearFilters,
  manageProjectsTo,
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

  const disciplineLabel = labelOf(disciplineOptions, disciplineFilterControls.selected);
  const stateLabel =
    stateFilterControls.selected && stateFilterControls.selected !== "all"
      ? labelOf(liveProjectStateFilterOptions, stateFilterControls.selected)
      : undefined;

  const sheetFilters: ActiveFilterPill[] = [
    ...(stateLabel
      ? [{ id: "state", label: `Status: ${stateLabel}`, icon: <LuFilter size={14} />, onCancel: () => stateFilterControls.onChange("all") }]
      : []),
    ...(disciplineLabel
      ? [{ id: "discipline", label: `Disciplina: ${disciplineLabel}`, icon: <LuGraduationCap size={14} />, onCancel: () => disciplineFilterControls.onChange(undefined) }]
      : []),
  ];
  // Sessão/projeto moram na URL e o nome vem do backend: o pill não depende das opções do painel nem do resultado.
  const activeFilters: ActiveFilterPill[] = [...targetPills, ...sheetFilters];
  // Contador do botão "Filtros" = o que se escolhe dentro do painel (a sessão conta quando é uma só).
  const sheetCount = sheetFilters.length + (sessionFilterControls.selected ? 1 : 0);

  const searchField = (
    <SearchDynamicInputField
      value={searchControls.search}
      onChange={searchControls.onSearchChange}
      placeholder="Buscar projeto..."
      variant="outlined"
      inputSize="md"
      showClear
    />
  );

  const scopeToggle = (
    <ToggleGroup
      options={liveProjectScopeOptions}
      value={scopeControls.selected ?? "mine"}
      onChange={scopeControls.onChange}
    />
  );

  const filterTrigger = <FilterSheetTrigger onOpen={filterSheet.open} activeCount={sheetCount} />;

  const manageLink = manageProjectsTo && (
    <ButtonLink to={manageProjectsTo} variant="outline" scheme="neutral" leftIcon={LuSettings2}>
      Gerenciar projetos
    </ButtonLink>
  );

  return (
    <div className={styles.wrapper}>
      {isMobileLargeDown ? (
        <ToolbarRow wrap>
          <ToolbarGroup wrap>
            <SearchWrap maxWidth="100%" minWidth="0">
              {searchField}
            </SearchWrap>
          </ToolbarGroup>
          <ToolbarGroup wrap>{scopeToggle}</ToolbarGroup>
          <ActionsGroup pushRight gap="sm">
            {filterTrigger}
            {manageLink}
          </ActionsGroup>
        </ToolbarRow>
      ) : (
        <ToolbarRow spacingContent wrap>
          <ToolbarGroup wrap grow>
            <SearchWrap maxWidth="340px" minWidth="220px">
              {searchField}
            </SearchWrap>
            {scopeToggle}
          </ToolbarGroup>

          <ActionsGroup pushRight gap="sm">
            {filterTrigger}
            <SelectDropdown<LiveProjectSortType>
              options={liveProjectSorterOptions}
              selected={sorterControls.selected}
              onChange={sorterControls.onChange}
              icon={LuArrowUpDown}
              placeholder="Ordenar"
              dropdownMaxWidth={220}
            />
            {manageLink}
          </ActionsGroup>
        </ToolbarRow>
      )}

      {activeFilters.length > 0 && (
        <div className={styles.activeFiltersRow}>
          <ActiveFilterPills filters={activeFilters} />
          <Button type="button" leftIcon={LuFilterX} variant="ghost" scheme="neutral" size="sm" onClick={onClearFilters}>
            Limpar filtros
          </Button>
        </div>
      )}

      {summary && <LiveEventProjectSummaryBar summary={summary} />}

      <FilterSheet
        subject="Projetos"
        open={filterSheet.isOpen}
        onClose={filterSheet.close}
        onReset={onClearFilters}
        resetDisabled={!isFilterActive}
      >
        <FilterSheetSection title="Status">
          <FilterSheetSelect
            options={liveProjectStateFilterOptions}
            selected={stateFilterControls.selected}
            onChange={stateFilterControls.onChange}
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
        {isMobileLargeDown && (
          <FilterSheetSection title="Ordenar por">
            <FilterSheetSelect
              options={liveProjectSorterOptions}
              selected={sorterControls.selected}
              onChange={sorterControls.onChange}
            />
          </FilterSheetSection>
        )}
      </FilterSheet>
    </div>
  );
};

export default LiveEventProjectControls;
