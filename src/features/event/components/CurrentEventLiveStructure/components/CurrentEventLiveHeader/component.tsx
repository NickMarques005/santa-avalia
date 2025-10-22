import React from "react";
import styles from "./CurrentEventLiveHeader.module.scss";
import CurrentEventInfoSection from "../CurrentEventInfoSection/component";
import { CurrentEventLiveHeaderProps } from "./types";

const CurrentEventLiveHeader: React.FC<CurrentEventLiveHeaderProps> = ({ publicEvent, isLoading }) => {
  return (
    <header className={styles.eventHeader}>
      <div className={styles.headerContent}>
        <CurrentEventInfoSection publicEvent={publicEvent} isLoading={isLoading} />
      </div>
    </header>
  );
};

export default CurrentEventLiveHeader;
