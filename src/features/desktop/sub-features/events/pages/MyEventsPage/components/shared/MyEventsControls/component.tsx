import { MyEventsControlsProps } from "@shared/types/pages/desktop/myEventControls";
import styles from "./MyEventsControls.module.scss";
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
    <div className={styles.controlsWrapper}>
      {!isCalendarView && (
        <div className={styles.filterWrapper}>
          <MyEventsFilters {...filterControls} />
        </div>
      )}

      <div
        className={`${styles.controlsRow} ${
          isCalendarView ? styles.calendarView : styles.listView
        }`}
      >
        {!isCalendarView && <MyEventsSorter {...sorterControls} />}
        <MyEventsViewToggle {...viewToggleControls} />
      </div>
    </div>
  );
};

export default MyEventsControls;
