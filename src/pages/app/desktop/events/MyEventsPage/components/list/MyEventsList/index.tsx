import styles from "./styles.module.css";
import { AcademicEventStructure } from "@/types/features/event/event";
import MyEventListCard from "./components/MyEventCardList/index";

interface MyEventsListProps {
    events: AcademicEventStructure[];
}

const MyEventsList = ({ events }: MyEventsListProps) => {
    if (events.length === 0) {
        return <p className={styles.emptyMessage}>Nenhum evento encontrado.</p>;
    }

    return (
        <div className={styles.eventsListContainer}>
            {events.map((event) => (
                <MyEventListCard key={event._id} event={event} />
            ))}
        </div>
    );
};

export default MyEventsList;
