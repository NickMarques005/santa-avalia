import React from "react";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./EditedEventCard.module.scss";
import { RecentlyEditedEventItem } from "@/shared/types/features/event/event.item.types";
import { EVENT_STATUS_CONFIG } from "@/shared/constants/component/event-status.map.labels";
import { LuCalendar, LuFolderOpen } from "react-icons/lu";

interface EditedEventCardProps {
  event: RecentlyEditedEventItem;
  onClick?: (eventId: string) => void;
}

const EditedEventCard: React.FC<EditedEventCardProps> = ({
  event,
  onClick,
}) => {
  const config = EVENT_STATUS_CONFIG[event.status];
  const hasImage = !!event.imageUrl;
  return (
    <div
      className={styles.card}
      onClick={() => onClick?.(event.eventId)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick?.(event.eventId)}
      aria-label={`Abrir evento ${event.eventName}`}
    >
      {/* Imagem */}
      <div className={styles.imageSection}>
        {hasImage ? (
          <img
            src={event.imageUrl!}
            alt={event.eventName}
            className={styles.image}
          />
        ) : (
          <div className={styles.imagePlaceholder}>
            <div className={styles.iconWrapper}>
              <LuCalendar size={32} color="currentColor" />
            </div>
          </div>
        )}
        <div className={styles.statusOverlay}>
          <span
            className={styles.statusBadge}
            style={{
              color: config.color,
              background: config.bg,
            }}
          >
            {config.label}
          </span>
        </div>
      </div>

      {/* Conteúdo */}
      <div className={styles.content}>
        <h3 className={styles.title} title={event.eventName}>
          {event.eventName}
        </h3>

        <div className={styles.meta}>
          <span className={styles.metaItem}>
            {formatRelativeTimeFromNow(event.lastEditedAt)}
          </span>
          <span className={styles.metaItem}>
            <LuFolderOpen size={14} color={"currentColor"} />
            {event.projectCount} projeto{event.projectCount !== 1 ? "s" : ""}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EditedEventCard;
