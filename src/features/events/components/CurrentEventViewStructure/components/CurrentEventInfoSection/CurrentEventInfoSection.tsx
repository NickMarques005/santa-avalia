import React from "react";
import styles from "./CurrentEventInfoSection.module.scss";
import images from "@/shared/utils/ui/images/images";
import { CurrentEventInfoSectionProps } from "./types";
import { MdLocationOn, MdCalendarToday } from "react-icons/md";
import { FaUsers } from "react-icons/fa6";
import { IoBookmark } from "react-icons/io5";
import { formatPeriodLabel } from "@/shared/utils/date/formatDate";

const CurrentEventInfoSection: React.FC<CurrentEventInfoSectionProps> = ({
  eventView,
  isLoading,
  isSaved,
}) => {
  const eventImage = eventView?.imageUrl;
  const eventName = eventView?.name ?? "Evento";
  const eventShortDescription =
    eventView?.shortDescription || "Descrição curta não disponível";
  const membersCount = eventView?.memberCount ?? 0;
  const periodLabel = eventView?.period?.startDate
    ? formatPeriodLabel(eventView.period.startDate, eventView.period.endDate)
    : null;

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
            <p className={styles.eventDescription}>{eventShortDescription}</p>

            <div className={styles.metadataRow}>
              {isSaved && (
                <span className={styles.metaBadge}>
                  <IoBookmark size={13} />
                  Salvo
                </span>
              )}

              {eventView?.isPublished && (
                <span className={styles.metaBadge}>
                  <span className={`${styles.metaDot} ${styles.dotGreen}`} />
                  Publicado
                </span>
              )}

              {periodLabel && (
                <span className={styles.metaBadge}>
                  <MdCalendarToday size={14} />
                  {periodLabel.main}
                  {periodLabel.sub ? ` · ${periodLabel.sub}` : ""}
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
