import React from "react";
import { Link } from "react-router-dom";
import styles from "./EventSection.module.scss";
import { EventSectionProps } from "./types";
import { FaChevronRight, FaClock, FaLocationDot } from "react-icons/fa6";
import images from "@/shared/utils/ui/images/images";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";

const EventSection: React.FC<EventSectionProps> = ({
  eventId,
  eventName,
  eventDate,
  eventLocation,
  eventImage,
  formatDate,
}) => {
  const eventHref = eventId
    ? CompleteCurrentEventEditPaths.ROOT.replace(
        ":id",
        encodeURIComponent(eventId),
      )
    : undefined;

  const cardContent = (
    <div className={styles.eventImageContainer}>
      {eventImage ? (
        <div
          className={styles.eventImage}
          style={{
            backgroundImage: `url(${eventImage})`,
          }}
        />
      ) : (
        <div className={styles.eventImageFallback}>
          <img
            src={images.event_images.icons.event_colorful_icon}
            alt=""
            aria-hidden="true"
            className={styles.fallbackIcon}
            draggable={false}
          />
        </div>
      )}
      <div className={styles.eventOverlay}>
        <div className={styles.eventInfo}>
          <h5 className={styles.eventName}>{eventName || "Evento sem nome"}</h5>
          <div className={styles.eventDetails}>
            {eventDate && (
              <div className={styles.eventDetail}>
                <div className={styles.detailIconWrap}>
                  <FaClock size={12} color="#fff" />
                </div>
                <span className={styles.eventDetailLabel}>
                  {formatDate(eventDate)}
                </span>
              </div>
            )}
            {eventLocation && (
              <div className={styles.eventDetail}>
                <div className={styles.detailIconWrap}>
                  <FaLocationDot size={12} color="#fff" />
                </div>
                <span className={styles.eventDetailLabel}>{eventLocation}</span>
              </div>
            )}
          </div>
        </div>
        {eventHref && (
          <span className={styles.chevron} aria-hidden="true">
            <FaChevronRight size={14} color="#fff" />
          </span>
        )}
      </div>
    </div>
  );

  return (
    <section className={styles.sectionEvent}>
      <h4 className={styles.sectionTitle}>Evento Vinculado</h4>
      {eventHref ? (
        <Link to={eventHref} className={styles.eventCard}>
          {cardContent}
        </Link>
      ) : (
        <div className={styles.eventCard}>{cardContent}</div>
      )}
    </section>
  );
};

export default EventSection;
