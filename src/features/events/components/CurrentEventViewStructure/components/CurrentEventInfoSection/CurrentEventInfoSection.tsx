import React from "react";
import styles from "./CurrentEventInfoSection.module.scss";
import images from "@/shared/utils/ui/images/images";
import { CurrentEventInfoSectionProps } from "./types";

const CurrentEventInfoSection: React.FC<CurrentEventInfoSectionProps> = ({
  publicEvent,
  isLoading,
}) => {
  const eventImage = publicEvent?.image?.url;
  const eventName = publicEvent?.name ?? "Evento";
  const eventDescription =
    publicEvent?.shortDescription ?? publicEvent?.description;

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
              alt="Event placeholder"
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
          </>
        ) : (
          <>
            <h1 className={styles.eventTitle}>{eventName}</h1>
            {eventDescription && (
              <p className={styles.eventDescription}>{eventDescription}</p>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CurrentEventInfoSection;
