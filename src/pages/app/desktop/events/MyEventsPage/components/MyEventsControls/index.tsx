// MyEventsControls.tsx

import { MyEventsControlsProps } from "@/types/pages/desktop/MyEventsControlsTypes";
import MyEventsFilters from "./components/MyEventFilters/index";
import MyEventsSorter from "./components/MyEventsSorter/index";
import MyEventsViewToggle from "./components/MyEventsViewToggle/index";
import styles from "./styles.module.css";

const MyEventsControls = ({
    filterControls,
    sorterControls,
    viewToggleControls
}: MyEventsControlsProps) => {
    return (
        <div className={styles.controlsWrapper}>
            <MyEventsFilters {...filterControls} />
            <div className={styles.controlsRow}>
                <MyEventsSorter {...sorterControls} />
                <MyEventsViewToggle {...viewToggleControls} />
            </div>
        </div>
    );
};

export default MyEventsControls;
