import React from "react";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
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
    <ScreenFrame
      header={
        !error && <CurrentEventLiveHeader event={event} isLoading={isLoading} />
      }
    >
      {!isLoading && !error && (
        <div className={styles.controlsPanel}>
          <div className={styles.tabsRow}>
            <CurrentEventLiveTabBar variant="default" />
          </div>
        </div>
      )}

      <div className={styles.contentArea}>{renderContent()}</div>
    </ScreenFrame>
  );
};

export default CurrentEventLiveLayout;
