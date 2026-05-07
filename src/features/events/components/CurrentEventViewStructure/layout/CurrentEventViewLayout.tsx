import React from "react";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import styles from "./CurrentEventViewLayout.module.scss";
import { Outlet } from "react-router-dom";
import CurrentEventViewHeader from "../components/CurrentEventViewHeader";
import CurrentEventViewTabBar from "../components/CurrentEventViewTabBar";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import CurrentEventViewNotFoundFallback from "../components/CurrentEventViewFallback";
import { useCurrentEventView } from "@/features/events/contexts/CurrentEventViewContext/useCurrentEventView";

const CurrentEventViewLayout: React.FC = () => {
  const { publicEvent, isLoading, error } = useCurrentEventView();

  const handleJoinEvent = () => {
    console.log("Participar do evento");
  };

  const handleLikeEvent = () => {
    console.log("Curtir evento");
  };

  const handleShareEvent = () => {
    console.log("Compartilhar evento");
  };

  const handleSaveEvent = () => {
    console.log("Salvar evento");
  };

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
          <CurrentEventViewNotFoundFallback />
        </div>
      );
    }

    return <Outlet />;
  };

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        {!error && (
          <CurrentEventViewHeader
            publicEvent={publicEvent}
            isLoading={isLoading}
            onJoin={handleJoinEvent}
            onLike={handleLikeEvent}
            onShare={handleShareEvent}
            onSave={handleSaveEvent}
          />
        )}

        <div className={baseStyles.contentBox}>
          {!isLoading && !error && (
            <div className={styles.controlsPanel}>
              <div className={styles.tabsRow}>
                <CurrentEventViewTabBar variant={"default"} />
              </div>
            </div>
          )}

          <div className={styles.contentArea}>{renderContent()}</div>
        </div>
      </div>
    </section>
  );
};

export default CurrentEventViewLayout;
