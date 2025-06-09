
import { MyEventsControlsProps } from "@/types/pages/desktop/myEventControls";
import * as Styled from "./component.styled";
import MyEventsFilters from "./components/MyEventFilters";
import MyEventsSorter from "./components/MyEventsSorter";
import MyEventsViewToggle from "./components/MyEventsViewToggle";

const MyEventsControls = ({
  filterControls,
  sorterControls,
  viewToggleControls,
}: MyEventsControlsProps) => {
  const isCalendarView = viewToggleControls.selected === "calendar";

  return (
    <Styled.ControlsWrapper>
      {!isCalendarView && (
        <Styled.FilterWrapper>
          <MyEventsFilters {...filterControls} />
        </Styled.FilterWrapper>
      )}

      <Styled.ControlsRow $calendarView={isCalendarView}>
        {!isCalendarView && <MyEventsSorter {...sorterControls} />}
        <MyEventsViewToggle {...viewToggleControls} />
      </Styled.ControlsRow>
    </Styled.ControlsWrapper>
  );
};

export default MyEventsControls;
