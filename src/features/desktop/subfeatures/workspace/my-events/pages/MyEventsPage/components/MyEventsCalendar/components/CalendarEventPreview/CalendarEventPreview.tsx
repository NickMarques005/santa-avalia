import { LuPencil } from "react-icons/lu";
import { BiSolidCalendarEvent } from "react-icons/bi";
import { CalendarEventItem } from "@/features/events/types/event.item.types";
import { CalendarEventPreviewProps } from "./types";
import styles from "./CalendarEventPreview.module.scss";
import {
  DRAFT_COLOR,
  getEventColor,
} from "../../../../constants/eventColor.constants";
import {
  formatEventDuration,
  formatEventStartTime,
} from "@/features/events/helpers/eventPeriodFormat";

const CalendarEventPreview = ({ event }: CalendarEventPreviewProps) => {
  const rawEvent = event.event.extendedProps.raw as CalendarEventItem;
  const isDraft = Boolean(event.event.extendedProps.isDraft);
  const isStart = event.isStart;
  const isEnd = event.isEnd;
  const isMiddle = !isStart && !isEnd;

  const startTime = formatEventStartTime(rawEvent.period);
  const duration = formatEventDuration(rawEvent.period);

  const color = isDraft ? DRAFT_COLOR : getEventColor(rawEvent.id);
  const isEndClosed = isEnd;

  const chipClass = [
    styles.chip,
    isStart && !isEnd ? styles.chipStart : "",
    !isStart && isEnd ? styles.chipEnd : "",
    isMiddle ? styles.chipMiddle : "",
    isEndClosed ? styles.chipClosed : "",
    isDraft ? styles.chipDraft : "",
  ]
    .filter(Boolean)
    .join(" ");

  const hasTimeInfo = Boolean(startTime || duration);

  return (
    <div
      className={chipClass}
      style={
        {
          "--event-bg": color.bg,
          "--event-border": color.border,
          "--event-text": color.text,
        } as React.CSSProperties
      }
    >
      {isStart && (hasTimeInfo || isDraft) && (
        <span className={styles.chipMeta}>
          <span className={styles.chipIcon} style={{ color: color.icon }}>
            <BiSolidCalendarEvent size={16} />
          </span>
          {hasTimeInfo && (
            <span className={styles.chipTime}>
              <span className={styles.chipTimeFull}>
                {startTime && `Começa às ${startTime}`}
                {startTime && duration && " · "}
                {duration && `${duration} no total`}
              </span>
              <span className={styles.chipTimeCompact}>
                {duration ?? startTime}
              </span>
            </span>
          )}
          {isDraft && (
            <>
              <span className={styles.chipDraftDot} title="Rascunho" />
              <span className={styles.chipDraftIcon} title="Rascunho">
                <LuPencil size={15} />
              </span>
            </>
          )}
        </span>
      )}
      <span className={styles.chipTitle}>{rawEvent.name}</span>
    </div>
  );
};

export default CalendarEventPreview;
