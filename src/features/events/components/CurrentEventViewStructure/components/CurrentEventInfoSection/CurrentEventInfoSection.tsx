import React from "react";
import styles from "./CurrentEventInfoSection.module.scss";
import images from "@/shared/utils/ui/images/images";
import { CurrentEventInfoSectionProps } from "./types";
import { MdLocationOn, MdCalendarToday } from "react-icons/md";
import { FaUsers } from "react-icons/fa6";

const fmtShort = (iso: string) =>
  new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const formatMetaDates = (
  startDate?: string | null,
  endDate?: string | null,
): string => {
  if (!startDate) return "";
  if (!endDate) return fmtShort(startDate);
  return `${fmtShort(startDate)} — ${fmtShort(endDate)}`;
};

const CurrentEventInfoSection: React.FC<CurrentEventInfoSectionProps> = ({
  eventView,
  isLoading,
}) => {
  const eventImage = eventView?.imageUrl;
  const eventName = eventView?.name ?? "Evento";
  const eventDescription = eventView?.shortDescription ?? eventView?.description;
  const membersCount = eventView?.memberCount ?? 0;
  const dateRange = formatMetaDates(
    eventView?.period?.startDate,
    eventView?.period?.endDate,
  );

  return (
    <div className={styles.eventInfoSection}>
      <div className={styles.eventImageContainer}>
        {isLoading ? (
          <div className={styles.imageSkeleton} />
        ) : eventImage ? (
          <img src={eventImage} alt={eventName} className={styles.eventImage} />
        ) : (
          <div className={styles.imagePlaceholder}>
            <img
              src={images.event_images.logo.santaavalia_event_vector_icon}
              alt=""
              className={styles.placeholderIcon}
            />
          </div>
        )}
      </div>

      <div className={styles.eventDetails}>
        {isLoading ? (
          <>
            <div className={styles.titleSkeleton} />
            <div className={styles.descriptionSkeleton} />
            <div className={styles.metaSkeleton} />
          </>
        ) : (
          <>
            <h1 className={styles.eventTitle}>{eventName}</h1>
            {eventDescription && (
              <p className={styles.eventDescription}>{eventDescription}</p>
            )}

            <div className={styles.metadataRow}>
              {eventView?.isPublished && (
                <span className={styles.metaBadge}>
                  <span className={`${styles.metaDot} ${styles.dotGreen}`} />
                  Publicado
                </span>
              )}

              {dateRange && (
                <span className={styles.metaBadge}>
                  <MdCalendarToday size={14} />
                  {dateRange}
                </span>
              )}

              {eventView?.location?.name && (
                <span className={styles.metaBadge}>
                  <MdLocationOn size={14} />
                  {eventView.location.name}
                </span>
              )}

              {membersCount > 0 && (
                <span className={styles.metaBadge}>
                  <FaUsers size={14} />
                  {membersCount} {membersCount === 1 ? "membro" : "membros"}
                </span>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CurrentEventInfoSection;