import React from "react";
import styles from "./EventSection.module.scss";
import { EventSectionProps } from "./types";
import { FaClock, FaLocationDot, FaRegCalendar } from "react-icons/fa6";

const EventSection: React.FC<EventSectionProps> = ({
  eventName,
  eventDate,
  eventLocation,
  eventImage,
  formatDate,
}) => {
  return (
    <section className={styles.sectionEvent}>
      <h4 className={styles.sectionTitle}>Evento Vinculado</h4>
      <div className={styles.eventCard}>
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
              <div className={styles.fallbackIconCircle}>
                <FaRegCalendar size={32} color="#999" />
              </div>
            </div>
          )}
          <div className={styles.eventOverlay}>
            <div className={styles.eventInfo}>
              <h5 className={styles.eventName}>
                {eventName || "Evento sem nome"}
              </h5>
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
                    <span className={styles.eventDetailLabel}>
                      {eventLocation}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventSection;
