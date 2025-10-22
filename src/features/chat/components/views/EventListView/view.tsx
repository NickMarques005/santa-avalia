import { EventsListViewProps } from "./types";
import styles from "./EventListView.module.scss";
import BaseDivider from "@/shared/components/divider/BaseDivider";
import EventList from "./components/EventList";

const EventsListView = ({ events, onSelectEvent, loading }: EventsListViewProps) => {
  return (
    <div className={styles.viewContainer}>
      <div className={styles.header}>
        <h2>Meus Eventos</h2>
        <BaseDivider />
      </div>

      <div className={styles.listContainer}>
        {loading ? (
          <span className={styles.loading}>Carregando Eventos...</span>
        ) : (
          <EventList events={events} onSelect={onSelectEvent} />
        )}
      </div>
    </div>
  );
};

export default EventsListView;