
import styles from "./MyEventsControls.module.scss";
import MyEventsFilters from "./components/MyEventFilters";
import MyEventsSorter from "./components/MyEventsSorter";
import MyEventsViewToggle from "./components/MyEventsViewToggle";
import CreateEventButton from "../CreateEventButton";
import VerticalDivider from "@/shared/components/divider/VerticalDivider";
import { useRoleHasPermission } from "@/shared/hooks/role/useRoleHasPermission";
import HorizontalScrollSlider from "@/shared/components/slider/HorizontalScrollSlider/component";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import CreateEventFloatingPanel from "../../../../../components/CreateEventFloatingPanel";
import { useCreateEventPanelBehavior } from "./hooks/useCreateEventHandler";
import { MyEventsControlsProps } from "./types";

const MyEventsControls = ({
  filterControls,
  sorterControls,
  viewToggleControls,
}: MyEventsControlsProps) => {
  const { isOpen, toggle, close } = useCreateEventPanelBehavior();
  const { isMobileLargeDown } = useResponsive();
  const isCalendarView = viewToggleControls.selected === "calendar";
  const canAddEvent = useRoleHasPermission("CREATE_EVENT");
  const showDivider = canAddEvent;

  return (
    <div className={styles.controlsWrapper}>

      <HorizontalScrollSlider>
        <div
          className={`${styles.controlsRow} ${isCalendarView ? styles.calendarView : styles.listView
            }`}
        >
          {!isCalendarView && <MyEventsSorter {...sorterControls} />}
          <div className={styles.eventActions}>
            <MyEventsViewToggle {...viewToggleControls} />
            {
              !isMobileLargeDown &&
              <>
                {showDivider && <VerticalDivider />}
                {canAddEvent && (
                  <CreateEventButton
                    onClick={toggle}
                  />
                )}
              </>
            }
          </div>
        </div>
      </HorizontalScrollSlider>

      {
        isMobileLargeDown &&
        canAddEvent && (
          <CreateEventButton
            onClick={() => console.log("Adicionar evento")}
            style={{
              padding: "1rem"
            }}
            iconSize={isMobileLargeDown ? 20 : 18}
          />
        )
      }

      {!isCalendarView && (
        <div className={styles.filterWrapper}>
          <MyEventsFilters {...filterControls} />
        </div>
      )}

      <CreateEventFloatingPanel
        key={`create-event-panel`}
        isOpen={isOpen}
        onClose={close}
      />
    </div>
  );
};

export default MyEventsControls;
