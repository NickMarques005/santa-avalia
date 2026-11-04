import React, { useRef, useState } from "react";
import { TbBell, TbChevronLeft } from "react-icons/tb";
import images from "@/shared/utils/ui/images/images";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import EventNotificationsController from "@/features/notifications/controller/EventNotificationsController";
import { useGetNotificationUnreadCount } from "@/features/notifications/services/useGetNotificationUnreadCount.api";
import { useLiveHeaderMetrics } from "../../hooks/useLiveHeaderMetrics";
import { useLiveHeaderActions } from "../../hooks/useLiveHeaderActions";
import { useLiveHeaderMenu, type LiveHeaderMenuAction } from "../../hooks/useLiveHeaderMenu";
import HeaderIconAction from "../HeaderIconAction/HeaderIconAction";
import HeaderActionDropdown from "../HeaderActionDropdown/HeaderActionDropdown";
import LiveHeaderBackground from "../LiveHeaderBackground/LiveHeaderBackground";
import LiveHeaderCompactMetrics from "../LiveHeaderCompactMetrics/LiveHeaderCompactMetrics";
import type { CurrentEventLiveHeaderProps } from "../../types";
import styles from "./MobileCurrentEventLiveHeader.module.scss";

type LiveHeaderMobileAction = "notifications" | LiveHeaderMenuAction;

const MobileCurrentEventLiveHeader: React.FC<CurrentEventLiveHeaderProps> = ({
  event,
  isLoading,
  videoSrc,
}) => {
  const metrics = useLiveHeaderMetrics(event);
  const { goBack } = useLiveHeaderActions(event);
  const { actions: menuActions, handleAction: handleMenuAction } = useLiveHeaderMenu(event);

  // O "Notificações" do menu abre o painel "Notificações do Evento" ancorado na linha do topo; o contador de não lidas
  // (deste evento) vai no próprio rótulo (o menu não tem selo).
  const { data: unreadData } = useGetNotificationUnreadCount({ eventId: event?.id, enabled: !!event?.id });
  const unreadCount = unreadData?.data?.unread ?? 0;
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const topRowRef = useRef<HTMLDivElement>(null);

  const eventName = event?.name ?? "Evento ao Vivo";
  const eventImage = event?.imageUrl;
  const isLive = event?.status === "in_progress";

  const actions: ActionDropdownOption<LiveHeaderMobileAction>[] = [
    {
      label: unreadCount > 0 ? `Notificações (${unreadCount})` : "Notificações",
      value: "notifications",
      icon: TbBell,
    },
    ...menuActions,
  ];

  const handleAction = (action: LiveHeaderMobileAction) => {
    if (action === "notifications") setIsNotificationsOpen(true);
    else handleMenuAction(action);
  };

  return (
    <header className={styles.header} aria-busy={isLoading}>
      <LiveHeaderBackground videoSrc={videoSrc} />

      <div className={styles.content}>
        <div className={styles.topRow} ref={topRowRef}>
          <HeaderIconAction icon={TbChevronLeft} ariaLabel="Voltar" onClick={goBack} iconSize={22} />

          <div className={styles.avatar}>
            {isLoading ? (
              <div className={styles.avatarSkeleton} />
            ) : eventImage ? (
              <img src={eventImage} alt={eventName} className={styles.avatarImage} />
            ) : (
              <img
                src={images.event_images.logo.santaavalia_event_vector_icon}
                alt=""
                className={styles.avatarPlaceholder}
              />
            )}
          </div>

          <div className={styles.titleBlock}>
            {isLoading ? (
              <div className={styles.titleSkeleton} />
            ) : (
              <>
                <h1 className={styles.title} title={eventName}>
                  {eventName}
                </h1>
                {isLive && (
                  <span className={styles.liveBadge}>
                    <span className={styles.liveDot} aria-hidden="true" />
                    AO VIVO
                  </span>
                )}
              </>
            )}
          </div>

          <HeaderActionDropdown actions={actions} onSelect={handleAction} />
        </div>

        {isLoading || !event ? (
          <div className={styles.metricsSkeleton} />
        ) : (
          <LiveHeaderCompactMetrics event={event} metrics={metrics} isLive={isLive} size="sm" />
        )}
      </div>

      {event?.id && (
        <EventNotificationsController
          eventId={event.id}
          isOpen={isNotificationsOpen}
          onClose={() => setIsNotificationsOpen(false)}
          triggerRef={topRowRef}
        />
      )}
    </header>
  );
};

export default MobileCurrentEventLiveHeader;
