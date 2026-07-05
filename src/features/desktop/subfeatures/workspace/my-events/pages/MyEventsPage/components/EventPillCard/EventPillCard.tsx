import { LuCalendar } from "react-icons/lu";
import styles from "./EventPillCard.module.scss";
import { EventPillCardProps } from "./types";

function formatPillDate(dateIso?: string | null) {
  if (!dateIso) return "";
  return new Date(dateIso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
  });
}

const EventPillCard = ({ event, onClick, isActive }: EventPillCardProps) => {
  const hasImage = !!event.imageUrl?.trim();
  const isDraft = !event.isPublished;

  return (
    <button
      type="button"
      className={`${styles.pillCard} ${isActive ? styles.pillCardActive : ""}`}
      onClick={() => onClick?.(event)}
    >
      <div className={styles.imageWrapper}>
        {hasImage ? (
          <img
            className={styles.image}
            src={event.imageUrl!}
            alt={event.name}
          />
        ) : (
          <div className={styles.fallbackIcon}>
            <LuCalendar size={14} color="#fff" />
          </div>
        )}
      </div>

      <div className={styles.pillContent}>
        <span className={styles.pillTitle} title={event.name}>
          {event.name}
        </span>
        <span className={styles.pillSubtitle}>
          {formatPillDate(event.startDate)}
          {isDraft ? " · Rascunho" : ""}
        </span>
      </div>
    </button>
  );
};

export default EventPillCard;
