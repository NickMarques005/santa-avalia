import styles from "./ChatEventsList.module.scss";
import { ChatEventListProps } from "./types";
import { RiCalendarEventLine, RiDraftLine } from "react-icons/ri";
const ChatEventsList = ({
  events,
  onSelect
}: ChatEventListProps) => {
  return <ul className={styles.list}>
      {events.map(event => <li key={event.id} className={styles.eventCard} onClick={() => onSelect(event)}>
          <div className={styles.iconContainer}>
            {event.isSketch ? <RiDraftLine color="currentColor" /> : <RiCalendarEventLine color="currentColor" />}
          </div>
          <span className={styles.eventName}>{event.name}</span>
        </li>)}
    </ul>;
};
export default ChatEventsList;