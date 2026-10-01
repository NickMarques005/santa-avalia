import React, { useMemo } from "react";
import {
  LuCalendarClock,
  LuFilter,
  LuFilterX,
  LuGraduationCap,
} from "react-icons/lu";
import { MdSort } from "react-icons/md";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup/index";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import Button from "@/shared/components/controls/toggle/button/Button";
import ControlsGroup from "@/shared/components/composition/control/ControlsGroup";
import ActionsGroup from "@/shared/components/composition/control/ActionsGroup";
import SearchWrap from "@/shared/components/composition/control/SearchWrap";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import {
  liveProjectScopeOptions,
  liveProjectSorterOptions,
  liveProjectStateFilterOptions,
} from "@/features/events/constants/liveProjectControls.options";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import type { LiveProjectStateFilter } from "@/features/events/types/event.live.project.types";
import LiveEventProjectSummaryBar from "./components/LiveEventProjectSummaryBar/LiveEventProjectSummaryBar";
import type { LiveEventProjectControlsProps } from "./types";
import styles from "./LiveEventProjectControls.module.scss";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import ToolbarGroup from "@/shared/components/composition/toolbar/ToolbarGroup";

const LiveEventProjectControls: React.FC<LiveEventProjectControlsProps> = ({
  scopeControls,
  searchControls,
  disciplineFilterControls,
  sessionFilterControls,
  stateFilterControls,
  sorterControls,
  facets,
  summary,
  canViewAll = true,
  isFilterActive,
  onClearFilters,
}) => {
  const { isMobileLargeDown } = useResponsive();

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

  return (
    <div className={styles.wrapper}>
      <ToolbarRow spacingContent wrap>
        <ToolbarGroup wrap grow>
          <SearchWrap
            maxWidth={isMobileLargeDown ? "100%" : "340px"}
            minWidth="220px"
          >
            <SearchDynamicInputField
              value={searchControls.search}
              onChange={searchControls.onSearchChange}
              placeholder="Buscar projeto..."
              variant="outlined"
              inputSize="md"
              showClear
            />
          </SearchWrap>

          {canViewAll && (
            <ToggleGroup
              options={liveProjectScopeOptions}
              value={scopeControls.selected ?? "mine"}
              onChange={scopeControls.onChange}
            />
          )}
        </ToolbarGroup>

        <ControlsGroup wrap gap="sm">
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
          <SelectDropdown<LiveProjectStateFilter>
            options={liveProjectStateFilterOptions}
            selected={stateFilterControls.selected}
            onChange={stateFilterControls.onChange}
            placeholder="Status"
            icon={LuFilter}
            dropdownMaxWidth={220}
          />
          <SelectDropdown
            options={liveProjectSorterOptions}
            selected={sorterControls.selected}
            onChange={sorterControls.onChange}
            icon={MdSort}
          />
        </ControlsGroup>

        {isFilterActive && (
          <ActionsGroup pushRight gap="md">
            <Button
              type="button"
              leftIcon={LuFilterX}
              variant="ghost"
              scheme="neutral"
              onClick={onClearFilters}
            >
              Limpar filtros
            </Button>
          </ActionsGroup>
        )}
      </ToolbarRow>

      {summary && <LiveEventProjectSummaryBar summary={summary} />}
    </div>
  );
};

export default LiveEventProjectControls;
