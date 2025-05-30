import styles from "./styles.module.css";
import { AcademicStructure } from "@/types/features/event/EventTypes";
import MyEventListCard from "./components/MyEventCardList/index";

interface MyEventsListProps {
    events: AcademicStructure[];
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
