import styles from "./ChatEventsList.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { ChatEventListProps } from "./types";

const ChatEventsList = ({ events, onSelect }: ChatEventListProps) => {
  return (
    <ul className={styles.list}>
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

export default ChatEventsList;