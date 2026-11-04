import React, { useMemo } from "react";
import {
  LuCalendarClock,
  LuChevronsDownUp,
  LuChevronsUpDown,
  LuFilter,
  LuFilterX,
  LuGraduationCap,
  LuX,
} from "react-icons/lu";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup/index";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import Button from "@/shared/components/controls/toggle/button/Button";
import ControlsGroup from "@/shared/components/composition/control/ControlsGroup";
import ActionsGroup from "@/shared/components/composition/control/ActionsGroup";
import SearchWrap from "@/shared/components/composition/control/SearchWrap";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import ToolbarGroup from "@/shared/components/composition/toolbar/ToolbarGroup";
import FilterSheet, {
  FilterSheetSection,
  FilterSheetSelect,
  FilterSheetTrigger,
} from "@/shared/components/composition/control/FilterSheet";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import {
  liveEvaluationScopeOptions,
  liveEvaluationStatusFilterOptions,
} from "@/features/events/constants/liveEvaluationControls.options";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import type { LiveEvaluationStatusFilter } from "@/features/events/types/event.live.evaluation.types";
import type { EventLiveEvaluationControlsProps } from "./types";
import styles from "./EventLiveEvaluationControls.module.scss";

const EventLiveEvaluationControls: React.FC<
  EventLiveEvaluationControlsProps
> = ({
  scopeControls,
  searchControls,
  statusFilterControls,
  disciplineFilterControls,
  sessionFilterControls,
  facets,
  canViewAll = true,
  urlFilters,
  isFilterActive,
  onClearFilters,
  allExpanded,
  onToggleExpandAll,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const filterSheet = useSimpleToggle(false);

  const disciplineOptions = useMemo<SelectDropdownOption<string>[]>(
    () =>
      (facets?.disciplines ?? []).map((d) => ({
        value: d.id,
        label: d.name,
        icon: LuGraduationCap,
      })),
    [facets?.disciplines],
  );

  const sessionOptions = useMemo<SelectDropdownOption<string>[]>(
    () =>
      (facets?.sessions ?? []).map((s) => ({
        value: s.id,
        label: s.title,
        icon: LuCalendarClock,
      })),
    [facets?.sessions],
  );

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

  const urlFilterButtons = urlFilters?.map((filter) => (
    <Button
      key={filter.label}
      type="button"
      rightIcon={LuX}
      variant="outline"
      scheme="neutral"
      onClick={filter.onClear}
    >
      {filter.label}
    </Button>
  ));

  if (isMobileLargeDown) {
    // Só busca, escopo (2 opções) e expandir ficam à mostra; status/sessão/disciplina vão para o sheet
    const activeFilterCount = [
      statusFilterControls.selected !== "all",
      !!sessionFilterControls.selected,
      !!disciplineFilterControls.selected,
    ].filter(Boolean).length;

    return (
      <div className={styles.wrapper}>
        <ToolbarRow wrap>
          <ToolbarGroup wrap>
            <SearchWrap maxWidth="100%" minWidth="0">
              {searchField}
            </SearchWrap>
          </ToolbarGroup>

          {canViewAll && (
            <ToolbarGroup wrap>
              <ToggleGroup
                options={liveEvaluationScopeOptions}
                value={scopeControls.selected ?? "all"}
                onChange={scopeControls.onChange}
              />
            </ToolbarGroup>
          )}

          <ActionsGroup pushRight gap="sm">
            <FilterSheetTrigger onOpen={filterSheet.open} activeCount={activeFilterCount} />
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

          {!!urlFilters?.length && (
            <ToolbarGroup wrap>{urlFilterButtons}</ToolbarGroup>
          )}
        </ToolbarRow>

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
  }

  return (
    <div className={styles.wrapper}>
      <ToolbarRow spacingContent wrap>
        <ToolbarGroup wrap grow>
          <SearchWrap maxWidth="340px" minWidth="220px">
            {searchField}
          </SearchWrap>

          {canViewAll && (
            <ToggleGroup
              options={liveEvaluationScopeOptions}
              value={scopeControls.selected ?? "all"}
              onChange={scopeControls.onChange}
            />
          )}
        </ToolbarGroup>

        <ControlsGroup wrap gap="sm">
          <SelectDropdown<LiveEvaluationStatusFilter>
            options={liveEvaluationStatusFilterOptions}
            selected={statusFilterControls.selected}
            onChange={statusFilterControls.onChange}
            placeholder="Status"
            icon={LuFilter}
            dropdownMaxWidth={220}
          />
          <SelectDropdown<string>
            options={sessionOptions}
            selected={sessionFilterControls.selected}
            onChange={sessionFilterControls.onChange}
            placeholder="Sessão"
            icon={LuCalendarClock}
            dropdownMaxWidth={260}
            showClearOption
            clearOptionLabel="Todas as sessões"
          />
          <SelectDropdown<string>
            options={disciplineOptions}
            selected={disciplineFilterControls.selected}
            onChange={disciplineFilterControls.onChange}
            placeholder="Disciplina"
            icon={LuGraduationCap}
            dropdownMaxWidth={260}
            showClearOption
            clearOptionLabel="Todas as disciplinas"
          />
        </ControlsGroup>

        <ActionsGroup pushRight gap="md">
          {urlFilterButtons}
          {isFilterActive && (
            <Button
              type="button"
              leftIcon={LuFilterX}
              variant="ghost"
              scheme="neutral"
              onClick={onClearFilters}
            >
              Limpar filtros
            </Button>
          )}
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
    </div>
  );
};

export default EventLiveEvaluationControls;
