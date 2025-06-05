
import MyEventCard from "../../shared/MyEventCard";
import styles from "./styles.module.css";
import { AcademicEventStructure } from "@/types/features/event/event";

interface Props {
    events: AcademicEventStructure[];
}

const MyEventsGrid = ({ events }: Props) => {
    return (
        <div className={styles.gridContainer}>
            <div className={styles.grid}>
                {events.map((event) => (
                    <MyEventCard key={event._id} event={event} />
                ))}
            </div>
        </div>
    );
};

export default MyEventsGrid;