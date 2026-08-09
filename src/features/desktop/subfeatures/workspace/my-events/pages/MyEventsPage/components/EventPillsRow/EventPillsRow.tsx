import styles from "./EventPillsRow.module.scss";
import EventPillCard from "../EventPillCard/EventPillCard";
import { EventPillsRowProps } from "./types";
import SkeletonInlinePillList from "@/shared/components/feedback/skeleton/list/SkeletonInlinePillList";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider";
import { EventPillItem } from "@/features/events/types/event.item.types";

function EventPillsRow<T extends EventPillItem>({
  events,
  activeEventId,
  onSelectEvent,
  isInitialLoading = false,
  isFetching = false,
  title,
  subtitle,
}: EventPillsRowProps<T>) {
  const initialLoading = isInitialLoading && events.length === 0;
  const isBackgroundLoading = isFetching && events.length > 0;

  if (!initialLoading && events.length === 0) return null;

  const hasHeader = !!title || !!subtitle;

  return (
    <div className={styles.container}>
      {hasHeader && (
        <div className={styles.header}>
          {title && <h2 className={styles.title}>{title}</h2>}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
      )}

      {isInitialLoading ? (
        <SkeletonInlinePillList count={5} />
      ) : (
        <HorizontalScrollSlider>
          <div
            className={styles.pillsRow}
            data-loading={isBackgroundLoading || undefined}
          >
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
      )}
    </div>
  );
}

export default EventPillsRow;
