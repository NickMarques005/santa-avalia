import MyEventCard from "../MyEventCard";
import styles from "./styles.module.css";
import { EventStructure } from "@/types/features/event/EventTypes";

interface Props {
    events: EventStructure[];
}

const MyEventsGrid = ({ events }: Props) => {
    return (
        <div className={styles.gridContainer}>
            <div className={styles.grid}>
                {events.map((event) => (
                    <MyEventCard key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
};

export default MyEventsGrid;