import styles from "./EventPillsRow.module.scss";
import EventPillCard from "../EventPillCard/EventPillCard";
import { EventPillsRowProps } from "./types";
import SkeletonInlinePillList from "@/shared/components/feedback/skeleton/list/SkeletonInlinePillList";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider";

const EventPillsRow = ({
  events,
  activeEventId,
  onSelectEvent,
  isLoading = false,
}: EventPillsRowProps) => {
  if (isLoading) {
    return <SkeletonInlinePillList count={5} />;
  }

  if (events.length === 0) return null;

  return (
    <HorizontalScrollSlider>
      <div className={styles.pillsRow}>
        {events.map((event) => (
          <EventPillCard
            key={event.id}
            event={event}
            isActive={event.id === activeEventId}
            onClick={onSelectEvent}
          />
        ))}
      </div>
    </HorizontalScrollSlider>
  );
};

export default EventPillsRow;
