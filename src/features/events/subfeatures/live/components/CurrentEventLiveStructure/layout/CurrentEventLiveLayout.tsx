import { isEventFinished } from "@/shared/types/event/event.structure.types";
import React from "react";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import styles from "./CurrentEventLiveLayout.module.scss";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { LIVE_OR_VIEW_STATE } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import { getEventEditPath, getEventPostEventPath, getEventViewPath } from "@/shared/constants/paths/app/event/eventPaths";
import CurrentEventLiveHeader, { MobileCurrentEventLiveHeader } from "../components/CurrentEventLiveHeader";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext/useCurrentEventLive";
import CurrentEventLiveTabBar from "../components/CurrentEventLiveTabBar";
import CurrentEventLiveNotFoundFallback from "../components/CurrentEventLiveNotFoundFallback";
import videos from "@/shared/utils/ui/videos/videos";

const CurrentEventLiveLayout: React.FC = () => {
  const { event, isLoading, error } = useCurrentEventLive();
  const { isMobileLargeDown } = useResponsive();
  const liveOrView = (useLocation().state as Partial<typeof LIVE_OR_VIEW_STATE> | null)?.liveOrView === true;
  const liveHeaderVideoSrc = videos.liveEvent.live_event_background_animation;

  // isMobileLargeDown troca o header compact/expand pelo header mobile, que
  // é só o essencial (sem modo expandido) — mas mantém o vídeo de fundo, que
  // é parte da identidade da marca.
  const renderHeader = (headerLoading: boolean) =>
    isMobileLargeDown ? (
      <MobileCurrentEventLiveHeader
        event={event}
        isLoading={headerLoading}
        videoSrc={liveHeaderVideoSrc}
      />
    ) : (
      <CurrentEventLiveHeader
        event={event}
        isLoading={headerLoading}
        videoSrc={liveHeaderVideoSrc}
      />
    );

  // Veio de um aviso do andamento (ex.: "o evento está acabando") e o evento já não está em andamento: visualização.
  if (!isLoading && !error && event && liveOrView && event.status !== "in_progress") {
    return <Navigate to={getEventViewPath(event.id)} replace />;
  }
  if (!isLoading && !error && event && isEventFinished(event.status)) {
    return <Navigate to={getEventPostEventPath(event.id)} replace />;
  }
  // Cancelado (inclusive pelo socket com a página aberta): o live deixa de existir. A gestão vai para a edição
  // (de onde retira o cancelamento); os demais para a página do evento. O popup "Evento cancelado" vem do aviso.
  if (!isLoading && !error && event?.status === "cancelled") {
    const target = event.permissions.canManageLifecycle ? getEventEditPath(event.id) : getEventViewPath(event.id);
    return <Navigate to={target} replace />;
  }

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
        !error && (
          <>
            {renderHeader(isLoading)}
            {!isLoading && (
              <div className={styles.tabsBar}>
                <CurrentEventLiveTabBar
                  variant="default"
                  tabbarWrapperClassName={styles.tabsWrapper}
                  tabbarClassName={styles.customTabbar}
                />
              </div>
            )}
          </>
        )
      }
      backdropClassName={styles.customBackdrop}
    >
      <div className={styles.contentArea}>{renderContent()}</div>
    </ScreenFrame>
  );
};

export default CurrentEventLiveLayout;
