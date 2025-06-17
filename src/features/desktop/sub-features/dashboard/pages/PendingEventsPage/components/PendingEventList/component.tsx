import PendingEventCard from "../PendingEventCard";
import styles from "./PendingEventList.module.scss";
import mockPendingEvents from "@/shared/mocks/pendingEventsMockData";

const PendingEventList = () => {
  return (
    <div className={styles.listContainer}>
      {mockPendingEvents.map((event) => (
        <PendingEventCard key={event._id} event={event} />
      ))}
    </div>
  );
};

export default PendingEventList;
