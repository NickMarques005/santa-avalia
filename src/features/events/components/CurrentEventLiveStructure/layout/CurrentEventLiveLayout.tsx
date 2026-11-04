import { isEventFinished } from "@/features/events/types/event.structure.types";
import React from "react";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import styles from "./CurrentEventLiveLayout.module.scss";
import { Outlet } from "react-router-dom";
import CurrentEventLiveHeader, { MobileCurrentEventLiveHeader } from "../components/CurrentEventLiveHeader";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { useCurrentEventLive } from "@/features/events/contexts/live/CurrentLiveEventContext/useCurrentEventLive";
import CurrentEventLiveTabBar from "../components/CurrentEventLiveTabBar";
import CurrentEventLiveNotFoundFallback from "../components/CurrentEventLiveNotFoundFallback";
import CurrentEventPostEventPage from "../components/CurrentEventPostEventPage";
import videos from "@/shared/utils/ui/videos/videos";

const CurrentEventLiveLayout: React.FC = () => {
  const { event, isLoading, error } = useCurrentEventLive();
  const { isMobileLargeDown } = useResponsive();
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

  if (!isLoading && !error && event && isEventFinished(event.status)) {
    // RDN Evento em Andamento §4.2/4.3 + progress/RDN-reports-postevento.md —
    // página de pós-evento substitui por completo a experiência ao vivo (sem
    // abas, sem Outlet, sem o hero de vídeo do CurrentEventLiveHeader — a
    // página tem seu próprio banner de encerramento).
    return (
      <ScreenFrame backdropClassName={styles.customBackdrop}>
        <CurrentEventPostEventPage event={event} />
      </ScreenFrame>
    );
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
