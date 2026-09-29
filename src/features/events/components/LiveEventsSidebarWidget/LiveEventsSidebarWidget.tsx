import React from "react";
import clsx from "clsx";
import { LuChevronUp, LuChevronDown } from "react-icons/lu";
import { useLiveEvents } from "@/app/contexts/global/app/event/LiveEventsContext";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";
import BackgroundSideRays from "@/shared/components/primitives/background/BackgroundSideRays";
import SpecularBorder from "@/shared/components/primitives/border/SpecularBorder";
import { LiveEventsSidebarWidgetProps } from "./types";
import styles from "./LiveEventsSidebarWidget.module.scss";
import LiveEventsSidebarWidgetPopover from "../LiveEventsSidebarWidgetPopover";
import LiveEventsSidebarWidgetDrawer from "../LiveEventsSidebarWidgetDrawer";
import videos from "@/shared/utils/ui/videos/videos";

const BACKGROUND_VIDEO_SRC =
  videos.liveEvent.live_event_side_banner_background_animation;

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
}) => {
  const { liveEvents, isLoading, notificationCount } = useLiveEvents();
  const { isOpen, toggle, close, triggerRef, ref } = useGenericToggle(
    false,
    "live-events-sidebar-widget",
  );
  const [isContentCollapsed, setIsContentCollapsed] = React.useState(false);

  if (isLoading || liveEvents.length === 0) return null;

  const eventCount = liveEvents.length;
  const isCompact = mode === "compact";
  const isFullCollapsed = !isCompact && isContentCollapsed;

  return (
    <div
      className={clsx(
        styles.wrapper,
        isCompact && styles.wrapperCompact,
        className,
      )}
    >
      {notificationCount > 0 && (
        <span className={clsx(styles.badge, isCompact && styles.badgeCompact)}>
          {notificationCount}
        </span>
      )}
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        className={clsx(
          styles.card,
          isCompact && styles.cardCompact,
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
              autoPlay
              loop
              muted
              playsInline
            />
          )}
          {!BACKGROUND_VIDEO_SRC && (
            <div
              className={clsx(
                styles.backgroundGradient,
                styles.backgroundGradientSolo,
              )}
            />
          )}
        </div>

        {!isCompact && (
          <div
            className={clsx(
              styles.contentContainer,
              isFullCollapsed && styles.contentContainerCollapsed,
            )}
          >
            {!isFullCollapsed && (
              <h1 className={clsx(styles.title)}>Eventos em andamento</h1>
            )}
            <span
              className={clsx(
                styles.subtitle,
                isFullCollapsed && styles.subtitleCollapsed,
              )}
            >
              {eventCount}{" "}
              {eventCount === 1 ? "evento ativo" : "eventos ativos"} agora
            </span>
            {!isCompact && (
              <button
                type="button"
                className={styles.collapseToggle}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsContentCollapsed((prev) => !prev);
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
          </div>
        )}

        <SpecularBorder
          radius={isCompact ? 12 : 14}
          lineColor="#ffffff"
          baseColor="#1c1150"
          intensity={1}
          shineSize={12}
          shineFade={45}
          thickness={1.2}
          speed={0.3}
          followMouse
          proximity={220}
          autoAnimate
        />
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
