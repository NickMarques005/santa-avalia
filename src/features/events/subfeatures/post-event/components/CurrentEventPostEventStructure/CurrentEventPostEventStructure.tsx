import React from "react";
import { Navigate } from "react-router-dom";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { getEventLivePath } from "@/shared/constants/paths/app/event/eventPaths";
import { isEventFinished } from "@/shared/types/event/event.structure.types";
import { CurrentEventLiveProvider } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext/CurrentEventLiveProvider";
import { CurrentEventLiveSocketProvider } from "@/features/events/subfeatures/live/contexts/CurrentEventLiveSocketContext";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext/useCurrentEventLive";
import CurrentEventLiveNotFoundFallback from "../../../live/components/CurrentEventLiveStructure/components/CurrentEventLiveNotFoundFallback";
import CurrentEventPostEventPage from "./CurrentEventPostEventPage";
import styles from "./CurrentEventPostEventStructure.module.scss";

// Reaproveita a casca do live (`GET /live` + socket): o mesmo evento, só que encerrado.
const PostEventGate: React.FC = () => {
  const { event, isLoading, error } = useCurrentEventLive();

  if (isLoading) {
    return (
      <div className={styles.fallback} aria-busy="true" aria-live="polite">
        <BaseLoader size={36} color="#999" />
      </div>
    );
  }
  if (error || !event) {
    return (
      <div className={styles.fallback}>
        <CurrentEventLiveNotFoundFallback />
      </div>
    );
  }
  if (!isEventFinished(event.status)) return <Navigate to={getEventLivePath(event.id)} replace />;

  return <CurrentEventPostEventPage event={event} />;
};

const CurrentEventPostEventStructure: React.FC = () => (
  <CurrentEventLiveProvider>
    <CurrentEventLiveSocketProvider>
      <ScreenFrame backdropClassName={styles.backdrop}>
        <PostEventGate />
      </ScreenFrame>
    </CurrentEventLiveSocketProvider>
  </CurrentEventLiveProvider>
);

export default CurrentEventPostEventStructure;
