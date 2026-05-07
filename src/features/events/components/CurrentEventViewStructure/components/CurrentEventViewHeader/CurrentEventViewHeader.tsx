import React from "react";
import styles from "./CurrentEventViewHeader.module.scss";
import CurrentEventInfoSection from "../CurrentEventInfoSection/CurrentEventInfoSection";
import CurrentEventActionSection from "../CurrentEventActionSection";
import { CurrentEventViewHeaderProps } from "./types";

const CurrentEventViewHeader: React.FC<CurrentEventViewHeaderProps> = ({
  publicEvent,
  isLoading,
  onJoin,
  onLike,
  onShare,
  onSave,
}) => {
  return (
    <header className={styles.eventHeader}>
      <div className={styles.headerContent}>
        <CurrentEventInfoSection
          publicEvent={publicEvent}
          isLoading={isLoading}
        />
        <CurrentEventActionSection
          isLoading={isLoading}
          onJoin={onJoin}
          onLike={onLike}
          onShare={onShare}
          onSave={onSave}
        />
      </div>
    </header>
  );
};

export default CurrentEventViewHeader;
