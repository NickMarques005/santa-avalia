import { MyEventCard } from "../../shared/MyEventCard";
import styles from "./MyEventsGrid.module.scss";
import { MyEventsGridProps } from "./types";

const MyEventsGrid = ({ events }: MyEventsGridProps) => {
  return (
    <div className={styles.gridContainer}>
      <div className={styles.grid}>
        {events.map((event) => (
          <MyEventCard key={event._id} event={event} />
        ))}
      </div>
    </div>
  );
};

export default MyEventsGrid;
