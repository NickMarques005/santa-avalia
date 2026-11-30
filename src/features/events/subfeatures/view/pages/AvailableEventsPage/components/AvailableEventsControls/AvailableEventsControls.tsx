import React from "react";
import { AvailableEventsControlsProps } from "./types";
import EventsTypeFilter from "../EventsTypeFilter";
import EventsSearchInput from "../../../../../../components/EventsSearchInput";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import Button from "@/shared/components/controls/toggle/button/Button";
import {
  LuFilter,
  LuCalendarRange,
  LuArrowUpDown,
  LuHistory,
  LuBookmark,
} from "react-icons/lu";
import { TbCalendarUser } from "react-icons/tb";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import type { GlobalPeriodFilterValue } from "@/shared/constants/controls/filter/filterMap";
import type { EventLifecycleFilterValue } from "@/shared/types/controls/filter.types";
import {
  availableEventSorterOptions,
  AvailableEventSorterValue,
} from "../../constants/availableEventsSorter.options";
import { eventStatusFilterOptions } from "@/features/events/constants/eventStatusFilter.options";
import { eventPeriodFilterOptions } from "@/features/events/constants/eventPeriodFilter.options";
import { eventUpdatedFilterOptions } from "@/features/events/constants/eventUpdatedFilter.options";
import ControlsStack from "@/shared/components/composition/control/ControlsStack";
import SearchWrap from "@/shared/components/composition/control/SearchWrap";
import ControlsGroup from "@/shared/components/composition/control/ControlsGroup";
import ControlsRow from "@/shared/components/composition/control/ControlsRow";
import styles from "./AvailableEventsControls.module.scss";

const AvailableEventsControls: React.FC<AvailableEventsControlsProps> = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  selectedSorter,
  setSelectedSorter,
  statusFilter,
  setStatusFilter,
  periodFilter,
  setPeriodFilter,
  updatedFilter,
  setUpdatedFilter,
  savedOnly,
  setSavedOnly,
  className = "",
}) => {
  const isSavedOnly = savedOnly === "saved";
  return (
    <ControlsStack className={className}>
      {/* Linha 1: busca + dropdowns */}
      <ControlsRow wrap gap="sm">
        <SearchWrap>
          <EventsSearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Buscar por evento..."
          />
        </SearchWrap>

        <ControlsGroup wrap gap="sm">
          <SelectDropdown<EventLifecycleFilterValue>
            options={eventStatusFilterOptions}
            selected={statusFilter}
            onChange={setStatusFilter}
            placeholder="Status"
            icon={LuFilter}
            dropdownMaxWidth={170}
          />
          <SelectDropdown<GlobalPeriodFilterValue>
            options={eventPeriodFilterOptions}
            selected={periodFilter}
            onChange={setPeriodFilter}
            placeholder="Quando"
            icon={LuCalendarRange}
            dropdownMaxWidth={190}
          />
          <SelectDropdown<GlobalPeriodFilterValue>
            options={eventUpdatedFilterOptions}
            selected={updatedFilter}
            onChange={setUpdatedFilter}
            placeholder="Atualizado"
            icon={LuHistory}
            dropdownMaxWidth={180}
          />
          <SelectDropdown<AvailableEventSorterValue>
            options={availableEventSorterOptions}
            selected={selectedSorter}
            onChange={setSelectedSorter}
            icon={LuArrowUpDown}
            dropdownMaxWidth={200}
          />
        </ControlsGroup>
      </ControlsRow>

      {/* Linha 2: filtros de categoria + link */}
      <ControlsRow justify="between" align="center" className={styles.customActionRow}>
        <ControlsGroup wrap gap="sm">
          <EventsTypeFilter
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </ControlsGroup>

        <ControlsGroup wrap gap="sm">
          <Button
            type="button"
            leftIcon={LuBookmark}
            variant={isSavedOnly ? "filled" : "outline"}
            scheme={isSavedOnly ? "primary" : "neutral"}
            radius="pill"
            onClick={() => setSavedOnly(isSavedOnly ? "all" : "saved")}
          >
            Salvos
          </Button>

          <ButtonLink
            to={CompleteDesktopPaths.WORKSPACE_MY_EVENTS}
            variant="glass"
            scheme="primary"
            radius="pill"
            leftIcon={TbCalendarUser}
          >
            Meus eventos
          </ButtonLink>
        </ControlsGroup>
      </ControlsRow>
    </ControlsStack>
  );
};

export default AvailableEventsControls;
