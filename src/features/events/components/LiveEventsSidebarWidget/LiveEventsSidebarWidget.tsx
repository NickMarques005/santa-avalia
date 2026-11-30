import React from "react";
import clsx from "clsx";
import { motion, useReducedMotion, Variants } from "framer-motion";
import { LuChevronUp, LuChevronDown, LuCalendar } from "react-icons/lu";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { useLiveEvents } from "@/app/contexts/global/app/event/LiveEventsContext";
import { useLocalStorage } from "@/app/contexts/global/storage/LocalStorageContext";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";
import BackgroundSideRays from "@/shared/components/primitives/background/BackgroundSideRays";
import { LiveEventsSidebarWidgetProps } from "./types";
import styles from "./LiveEventsSidebarWidget.module.scss";
import LiveEventsSidebarWidgetPopover from "../LiveEventsSidebarWidgetPopover";
import LiveEventsSidebarWidgetDrawer from "../LiveEventsSidebarWidgetDrawer";
import videos from "@/shared/utils/ui/videos/videos";
import images from "@/shared/utils/ui/images/images";

const CALENDAR_IMAGE_SRC =
  images.event_images.illustrations.live_event_calendar_sidebar_widget;

const BACKGROUND_VIDEO_SRC =
  videos.liveEvent.live_event_side_banner_background_animation;

// Ao abrir o popover o calendário sai pela direita (1s, com um recuo antes de
// disparar) e, ao fechar, volta com bounce. A ilustração do popover entra com o
// movimento inverso, 1s depois (ver LiveEventsCompactContent).
const CALENDAR_EXIT_DISTANCE = 160;

const CALENDAR_VARIANTS: Variants = {
  idle: {
    x: 0,
    transition: { type: "spring", duration: 0.7, bounce: 0.45, delay: 0.15 },
  },
  away: {
    x: [0, -10, CALENDAR_EXIT_DISTANCE],
    transition: { duration: 1, times: [0, 0.2, 1], ease: ["easeOut", "easeIn"] },
  },
};

const CALENDAR_VARIANTS_REDUCED: Variants = {
  idle: { x: 0, transition: { duration: 0 } },
  away: { x: CALENDAR_EXIT_DISTANCE, transition: { duration: 0 } },
};

const SIDE_RAYS_RED = "#c6f7fd";
const SIDE_RAYS_BLUE = "#97d6f5";

const SIDE_RAYS_FULL = {
  intensity: 4,
  spread: 2,
  opacity: 0.25,
  blend: 1.6,
  saturation: 2,
  falloff: 1,
  speed: 3,
} as const;

const SIDE_RAYS_COMPACT = {
  intensity: 3,
  spread: 2,
  opacity: 0.25,
  blend: 1.6,
  saturation: 2,
  falloff: 1,
  speed: 3,
} as const;

const LiveEventsSidebarWidget: React.FC<LiveEventsSidebarWidgetProps> = ({
  mode = "full",
  className,
  isMobile = false,
  allowExpand = true,
}) => {
  const { liveEvents, isLoading, notificationCount } = useLiveEvents();
  const { isOpen, toggle, close, triggerRef, ref } = useGenericToggle(
    false,
    "live-events-sidebar-widget",
  );
  const { getItem, setItem, keys } = useLocalStorage();
  const [isContentCollapsed, setIsContentCollapsed] = React.useState(
    () => getItem<boolean>(keys.LIVE_EVENTS_WIDGET_COLLAPSED) === true,
  );
  const reduceMotion = useReducedMotion();

  if (isLoading || liveEvents.length === 0) return null;

  const eventCount = liveEvents.length;
  const hasNotifications = notificationCount > 0;
  const isCompact = mode === "compact";
  const isFullCollapsed =
    !isCompact && (!allowExpand || isContentCollapsed);

  return (
    <div
      className={clsx(
        styles.wrapper,
        isCompact && styles.wrapperCompact,
        className,
      )}
    >
      {hasNotifications && (
        <span
          className={styles.dot}
          role="img"
          aria-label={`${notificationCount} ${notificationCount === 1 ? "notificação" : "notificações"}`}
        />
      )}
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        className={clsx(
          styles.card,
          isCompact && styles.cardCompact,
          hasNotifications && styles.cardNotched,
          isOpen && styles.cardOpen,
          isFullCollapsed && styles.cardContentCollapsed,
        )}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        title={isCompact ? "Eventos em andamento" : undefined}
      >
        <BackgroundSideRays
          className={styles.sideRays}
          rayColor1={SIDE_RAYS_RED}
          rayColor2={SIDE_RAYS_BLUE}
          origin="top-left"
          {...(isCompact ? SIDE_RAYS_COMPACT : SIDE_RAYS_FULL)}
        />
        <div className={styles.background}>
          {BACKGROUND_VIDEO_SRC && (
            <video
              className={styles.backgroundVideo}
              src={BACKGROUND_VIDEO_SRC}
              preload="auto"
              autoPlay
              loop
              muted
              playsInline
            />
          )}
          <motion.img
            variants={reduceMotion ? CALENDAR_VARIANTS_REDUCED : CALENDAR_VARIANTS}
            initial={false}
            animate={isOpen ? "away" : "idle"}
            className={clsx(
              styles.calendarImage,
              isCompact && styles.calendarImageCompact,
              isFullCollapsed && styles.calendarImageCollapsed,
            )}
            src={CALENDAR_IMAGE_SRC}
            alt=""
            aria-hidden="true"
            draggable={false}
          />
          {!BACKGROUND_VIDEO_SRC && (
            <div
              className={clsx(
                styles.backgroundGradient,
                styles.backgroundGradientSolo,
              )}
            />
          )}
        </div>

        {!isCompact && !isFullCollapsed && (
          <div className={styles.contentContainer}>
            <h1 className={styles.title}>Eventos em andamento</h1>
            <span className={styles.subtitle}>
              {eventCount}{" "}
              {eventCount === 1 ? "evento ativo" : "eventos ativos"} agora
            </span>
          </div>
        )}

        {isFullCollapsed && (
          <div
            className={styles.eventsBadge}
            role="img"
            aria-label={`${eventCount} ${eventCount === 1 ? "evento ativo" : "eventos ativos"} agora`}
          >
            <AvatarGroup
              members={liveEvents.map((event) => ({
                id: event.id,
                name: event.name,
                avatar: event.image,
              }))}
              count={eventCount}
              maxVisible={4}
              size={26}
              scheme="ocean"
              hasLabel={false}
              fallbackIcon={LuCalendar}
            />
          </div>
        )}

        {!isCompact && allowExpand && (
          <button
            type="button"
            className={styles.collapseToggle}
            onClick={(e) => {
              e.stopPropagation();
              setIsContentCollapsed(!isContentCollapsed);
              setItem(keys.LIVE_EVENTS_WIDGET_COLLAPSED, !isContentCollapsed);
            }}
            aria-label={
              isContentCollapsed ? "Expandir detalhes" : "Recolher detalhes"
            }
            aria-expanded={!isContentCollapsed}
          >
            {isContentCollapsed ? (
              <LuChevronDown size={13} />
            ) : (
              <LuChevronUp size={13} />
            )}
          </button>
        )}

        <span className={styles.runningBorder} aria-hidden="true" />
      </div>

      {isMobile ? (
        <LiveEventsSidebarWidgetDrawer
          events={liveEvents}
          isOpen={isOpen}
          onClose={close}
        />
      ) : (
        <LiveEventsSidebarWidgetPopover
          events={liveEvents}
          isOpen={isOpen}
          onClose={close}
          triggerRef={triggerRef}
          notificationCount={notificationCount}
          placement="right-start"
        />
      )}
    </div>
  );
};

export default LiveEventsSidebarWidget;
