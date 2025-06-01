
import MyEventCard from "../../shared/MyEventCard";
import styles from "./styles.module.css";
import { AcademicStructure } from "@/types/features/event/EventTypes";

interface Props {
    events: AcademicStructure[];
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