import React from "react";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import styles from "./CurrentEventLiveLayout.module.scss";
import { Outlet } from "react-router-dom";
import CurrentEventLiveHeader from "../components/CurrentEventLiveHeader";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { useCurrentEventLive } from "@/features/events/contexts/CurrentLiveEventContext/useCurrentEventLive";
import CurrentEventLiveTabBar from "../components/CurrentEventLiveTabBar";
import CurrentEventLiveNotFoundFallback from "../components/CurrentEventLiveNotFoundFallback";

const CurrentEventLiveLayout: React.FC = () => {
  const { event, isLoading, error } = useCurrentEventLive();

  const renderContent = () => {
    if (isLoading) {
      return (
        <div
          className={styles.fallbackContent}
          aria-busy="true"
          aria-live="polite"
        >
          <BaseLoader size={36} color="#999" />
        </div>
      );
    }

    if (error) {
      return (
        <div className={styles.fallbackContent}>
          <CurrentEventLiveNotFoundFallback />
        </div>
      );
    }

    return <Outlet />;
  };

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        {!error && (
          <CurrentEventLiveHeader event={event} isLoading={isLoading} />
        )}

        <div className={baseStyles.contentBox}>
          {!isLoading && !error && (
            <div className={styles.controlsPanel}>
              <div className={styles.tabsRow}>
                <CurrentEventLiveTabBar variant="default" />
              </div>
            </div>
          )}

          <div className={styles.contentArea}>{renderContent()}</div>
        </div>
      </div>
    </section>
  );
};

export default CurrentEventLiveLayout;
