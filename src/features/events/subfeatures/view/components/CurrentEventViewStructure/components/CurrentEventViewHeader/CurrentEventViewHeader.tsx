import React from "react";
import styles from "./CurrentEventViewHeader.module.scss";
import CurrentEventInfoSection from "../CurrentEventInfoSection/CurrentEventInfoSection";
import CurrentEventActionSection from "../CurrentEventActionSection";
import { CurrentEventViewHeaderProps } from "./types";

const CurrentEventViewHeader: React.FC<CurrentEventViewHeaderProps> = ({
  eventView,
  isLoading,
  primaryAction,
  secondaryActions,
  onSecondaryAction,
  isSaved,
}) => {
  const eventImageUrl = eventView?.imageUrl;

  return (
    <header className={styles.eventHeader}>
      {eventImageUrl ? (
        <>
          <div
            className={styles.headerBg}
            style={{ backgroundImage: `url(${eventImageUrl})` }}
            aria-hidden="true"
          />
          <div className={styles.headerColorOverlay} aria-hidden="true" />
        </>
      ) : (
        <div className={styles.headerDefaultBg} aria-hidden="true" />
      )}

      <div className={styles.headerLightLeft} aria-hidden="true" />
      <div className={styles.headerLightRight} aria-hidden="true" />
      <div className={styles.headerLightBottom} aria-hidden="true" />
      <div className={styles.headerTopStreak} aria-hidden="true" />
      <div className={styles.headerBottomFade} aria-hidden="true" />

      <div className={styles.headerContent}>
        <div className={styles.infoWrapper}>
          <CurrentEventInfoSection
            eventView={eventView}
            isLoading={isLoading}
            isSaved={isSaved}
          />
        </div>
        <div className={styles.actionsWrapper}>
          <CurrentEventActionSection
            isLoading={isLoading}
            primaryAction={primaryAction}
            secondaryActions={secondaryActions}
            onSecondaryAction={onSecondaryAction}
          />
        </div>
      </div>
    </header>
  );
};

export default CurrentEventViewHeader;
