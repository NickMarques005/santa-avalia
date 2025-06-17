import styles from "./MyEventsList.module.scss";
import MyEventCardListType from "./components/MyEventCardListType";
import { MyEventsListProps } from "./types";

const MyEventsList = ({ events }: MyEventsListProps) => {
  if (events.length === 0) {
    return <p className={styles.emptyMessage}>Nenhum evento encontrado.</p>;
  }

  return (
    <div className={styles.eventsListContainer}>
      {events.map((event) => (
        <MyEventCardListType key={event._id} event={event} />
      ))}
    </div>
  );
};

export default MyEventsList;
