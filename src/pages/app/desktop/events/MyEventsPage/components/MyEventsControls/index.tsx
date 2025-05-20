import MyEventsFilters from "./components/MyEventFilters";
import MyEventsSorter from "./components/MyEventsSorter";
import MyEventsViewToggle from "./components/MyEventsViewToggle";
import styles from "./styles.module.css";

const MyEventsControls = () => {
    return (
        <div className={styles.controlsWrapper}>
            <MyEventsFilters />
            <div className={styles.controlsRow}>
                <MyEventsSorter />
                <MyEventsViewToggle />
            </div>
        </div>
    );
};

export default MyEventsControls;