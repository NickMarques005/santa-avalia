import React from "react";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import styles from "./CurrentEventViewLayout.module.scss";
import { Outlet } from "react-router-dom";
import CurrentEventViewHeader from "../components/CurrentEventViewHeader";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import CurrentEventViewNotFoundFallback from "../components/CurrentEventViewFallback";
import { useCurrentEventView } from "@/features/events/contexts/CurrentEventViewContext/useCurrentEventView";

const CurrentEventViewLayout: React.FC = () => {
  const { eventView, isLoading, error } = useCurrentEventView();

  const handleJoinEvent = () => console.log("Participar do evento");
  const handleLikeEvent = () => console.log("Curtir evento");
  const handleShareEvent = () => console.log("Compartilhar evento");
  const handleSaveEvent = () => console.log("Salvar evento");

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
    <ScreenFrame
      header={
        !error && (
          <CurrentEventViewHeader
            eventView={eventView}
            isLoading={isLoading}
            onJoin={handleJoinEvent}
            onLike={handleLikeEvent}
            onShare={handleShareEvent}
            onSave={handleSaveEvent}
          />
        )
      }
    >
      <div className={styles.contentArea}>{renderContent()}</div>
    </ScreenFrame>
  );
};

export default CurrentEventViewLayout;
