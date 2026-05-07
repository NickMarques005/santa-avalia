import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import styles from "./EventCarouselCard.module.scss";
import { UpcomingPublicEventItem } from "@/shared/types/features/event/event.item.types";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import { EventCarouselCardProps } from "./types";
import { LuClock, LuMapPin } from "react-icons/lu";
import images from "@/shared/utils/ui/images/images";

const STATUS_LABEL: Partial<Record<UpcomingPublicEventItem["status"], string>> = {
  upcoming: "Em breve",
};

const EventCarouselCard: React.FC<EventCarouselCardProps> = ({
  event,
  index = 0,
  to
}) => {
  const statusLabel = STATUS_LABEL[event.status] ?? null;
  const dateLabel = formatDateCompactLabel(event.startDate);

  return (
    <motion.div
      className={styles.motionWrapper}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, type: "spring", stiffness: 260, damping: 24 }}
    >
      <Link
        to={to}
        className={styles.card}
        aria-label={`Abrir evento ${event.name}`}
      >
        <div className={styles.image}>
          {event.imageUrl ? (
            <img
              src={event.imageUrl}
              alt={event.name}
              draggable={false}
              className={styles.eventImage}
            />
          ) : (
            <div className={styles.imagePlaceholder}>
              <img
                alt="Imagem de evento placeholder"
                src={images.event_images.logo.santaavalia_event_vector_icon}
                className={styles.imagePlaceholderIcon}
              />
            </div>
          )}
          {statusLabel && (
            <span className={styles.badge} data-status={event.status}>
              {statusLabel}
            </span>
          )}
        </div>

        <div className={styles.body}>
          <h3 className={styles.title}>{event.name}</h3>

          {event.shortDescription && (
            <p className={styles.desc}>{event.shortDescription}</p>
          )}

          <div className={styles.meta}>
            {dateLabel && (
              <span className={styles.metaItem}>
                <LuClock size={14} />
                {dateLabel}
              </span>
            )}
            {event.locationName && (
              <span className={styles.metaItem}>
                <LuMapPin size={14} />
                {event.locationName}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default EventCarouselCard;