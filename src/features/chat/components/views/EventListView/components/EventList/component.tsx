import styles from "./EventsList.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { EventListProps } from "./types";

const EventList = ({ events, onSelect }: EventListProps) => {
  return (
    <ul className={styles.eventList}>
      {events.map((event) => (
        <li
          key={event.id}
          className={styles.eventCard}
          onClick={() => onSelect(event)}
        >
          <div className={styles.iconContainer}>
            <BaseIcon
              name={event.isSketch ? "RiDraftLine" : "RiCalendarEventLine"}
              size={20}
            />
          </div>
          <span className={styles.eventName}>{event.name}</span>
        </li>
      ))}
    </ul>
  );
};

export default EventList;