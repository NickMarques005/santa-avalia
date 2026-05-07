import { ChatEventsViewProps } from "./types";
import styles from "./ChatEventsView.module.scss";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import EventList from "../../components/ChatEventsList";

const ChatEventsView = ({
  events,
  onSelectEvent,
  loading,
}: ChatEventsViewProps) => {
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

export default ChatEventsView;
