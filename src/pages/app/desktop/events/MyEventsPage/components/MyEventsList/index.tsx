import styles from "./styles.module.css";
import { EventStructure } from "@/types/features/event/EventTypes";
import MyEventCardList from "./components/MyEventCardList/index";

interface Props {
    events: EventStructure[];
}

const MyEventsList = ({ events }: Props) => {
    if (events.length === 0) {
        return <p className={styles.emptyMessage}>Nenhum evento encontrado.</p>;
    }

    return (
        <div className={styles.eventsListContainer}>
            {events.map((event) => (
                <MyEventCardList key={event.id} event={event} />
            ))}
        </div>
    );
};

export default MyEventsList;
