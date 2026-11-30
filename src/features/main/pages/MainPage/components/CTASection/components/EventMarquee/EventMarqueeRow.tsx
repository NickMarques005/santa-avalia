import styles from "./EventMarquee.module.scss";
import ShowcaseCard from "./ShowcaseCard";
import GhostCard from "./GhostCard";
import { EventMarqueeRowProps, ShowcaseSlot } from "./types";

const renderSlot = (slot: ShowcaseSlot, focusable: boolean, onStart: () => void) =>
  slot.kind === "ghost" ? (
    <GhostCard key={slot.key} focusable={focusable} onStart={onStart} />
  ) : (
    <ShowcaseCard key={slot.key} event={slot.event} tone={slot.tone} focusable={focusable} />
  );

// Trilha com o conjunto duplicado; a animação CSS anda -50% e recomeça sem
// costura. A cópia é só visual (aria-hidden + inert)
const EventMarqueeRow = ({ slots, direction, index, onStart }: EventMarqueeRowProps) => (
  <div className={styles.row} data-row={index}>
    <div className={styles.track} data-direction={direction}>
      <div className={styles.group}>{slots.map((slot) => renderSlot(slot, true, onStart))}</div>
      <div className={styles.group} aria-hidden="true" inert>
        {slots.map((slot) => renderSlot(slot, false, onStart))}
      </div>
    </div>
  </div>
);

export default EventMarqueeRow;
