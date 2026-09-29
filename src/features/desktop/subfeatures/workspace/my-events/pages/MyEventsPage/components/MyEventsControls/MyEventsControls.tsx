import MyEventsSorter from "./components/MyEventsSorter";
import MyEventsViewToggle from "./components/MyEventsViewToggle/MyEventsViewToggle";
import CreateEventButton from "../CreateEventButton";
import VerticalDivider from "@/shared/components/primitives/divider/VerticalDivider";
import EventsSearchInput from "@/features/events/components/EventsSearchInput";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import Button from "@/shared/components/controls/toggle/button/Button";
import { LuHistory, LuArchive } from "react-icons/lu";
import { useRoleHasPermission } from "@/shared/hooks/role/useRoleHasPermission";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useCreateEventPanel } from "@/app/contexts/global/app/event/CreateEventPanelContext";
import { MyEventsControlsProps } from "./types";
import type { GlobalPeriodFilterValue } from "@/shared/constants/controls/filter/filterMap";
import { eventUpdatedFilterOptions } from "@/features/events/constants/eventUpdatedFilter.options";
import ControlsStack from "@/shared/components/composition/control/ControlsStack";
import ControlsRow from "@/shared/components/composition/control/ControlsRow";
import SearchWrap from "@/shared/components/composition/control/SearchWrap";
import ControlsGroup from "@/shared/components/composition/control/ControlsGroup";
import ActionsGroup from "@/shared/components/composition/control/ActionsGroup";
import MyEventsFilters from "./components/MyEventsFilters";

const MyEventsControls = ({
  filterControls,
  lifecycleFilterControls,
  archiveFilterControls,
  sorterControls,
  viewToggleControls,
  searchControls,
  updatedFilterControls,
  counts,
  lifecycleCounts,
}: MyEventsControlsProps) => {
  const { toggle: toggleCreateEvent } = useCreateEventPanel();
  const { isMobileLargeDown } = useResponsive();
  const isCalendarView = viewToggleControls.selected === "calendar";
  const canAddEvent = useRoleHasPermission("CREATE_EVENT");
  const isArchived = archiveFilterControls.selected === "archived";

  return (
    <ControlsStack>
      <ControlsRow wrap gap="sm">
        <SearchWrap
          maxWidth={isMobileLargeDown ? "100%" : "280px"}
          minWidth="220px"
        >
          <EventsSearchInput
            value={searchControls.search}
            onChange={searchControls.onSearchChange}
            placeholder="Buscar meus eventos..."
          />
        </SearchWrap>

        {!isCalendarView && (
          <ControlsGroup wrap gap="sm">
            <SelectDropdown<GlobalPeriodFilterValue>
              options={eventUpdatedFilterOptions}
              selected={updatedFilterControls.selected}
              onChange={updatedFilterControls.onChange}
              placeholder="Atualizado"
              icon={LuHistory}
              dropdownMaxWidth={190}
              showClearOption
              clearOptionLabel="Qualquer período"
            />
            <MyEventsSorter {...sorterControls} />
          </ControlsGroup>
        )}

        <ActionsGroup pushRight gap="md">
          <MyEventsViewToggle {...viewToggleControls} />
          {!isCalendarView && (
            <Button
              type="button"
              leftIcon={LuArchive}
              variant={isArchived ? "filled" : "outline"}
              scheme={isArchived ? "primary" : "neutral"}
              radius="pill"
              onClick={() =>
                archiveFilterControls.onChange(
                  isArchived ? "active" : "archived",
                )
              }
            >
              Arquivados{counts ? ` (${counts.archived})` : ""}
            </Button>
          )}
          {canAddEvent && !isMobileLargeDown && (
            <>
              <VerticalDivider />
              <CreateEventButton onClick={toggleCreateEvent} />
            </>
          )}
        </ActionsGroup>
      </ControlsRow>

      {isMobileLargeDown && canAddEvent && (
        <CreateEventButton onClick={toggleCreateEvent} />
      )}

      <MyEventsFilters
        isCalendarView={isCalendarView}
        statusControls={filterControls}
        lifecycleControls={lifecycleFilterControls}
        counts={counts}
        lifecycleCounts={lifecycleCounts}
      />
    </ControlsStack>
  );
};

export default MyEventsControls;
