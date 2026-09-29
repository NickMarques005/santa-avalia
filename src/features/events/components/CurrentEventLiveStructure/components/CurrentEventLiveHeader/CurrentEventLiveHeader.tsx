import React, { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import styles from "./CurrentEventLiveHeader.module.scss";
import images from "@/shared/utils/ui/images/images";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useLiveHeaderMetrics } from "./hooks/useLiveHeaderMetrics";
import LiveHeaderBackground from "./components/LiveHeaderBackground/LiveHeaderBackground";
import LiveHeaderActions from "./components/LiveHeaderActions/LiveHeaderActions";
import LiveHeaderCollapse from "./components/LiveHeaderCollapse/LiveHeaderCollapse";
import LiveHeaderExpandToggle from "./components/LiveHeaderExpandToggle/LiveHeaderExpandToggle";
import LiveHeaderCompactMetrics from "./components/LiveHeaderCompactMetrics/LiveHeaderCompactMetrics";
import LiveHeaderStats from "./components/LiveHeaderStats/LiveHeaderStats";
import LiveHeaderSessionCard from "./components/LiveHeaderSessionCard/LiveHeaderSessionCard";
import LiveHeaderCountdownCard from "./components/LiveHeaderCountdownCard/LiveHeaderCountdownCard";
import type { CurrentEventLiveHeaderProps } from "./types";

// Miniatura (compacto) → imagem de capa (expandido). A altura do compacto
// acompanha a do bloco título + chips ao lado.
const IMAGE_SIZE = {
  compact: { width: 126, height: 80 },
  expanded: { width: 264, height: 140 },
  expandedTablet: { width: 160, height: 90 },
} as const;

const TITLE_SIZE = {
  compact: "1.45rem",
  expanded: "2rem",
  expandedTablet: "1.55rem",
} as const;

const CurrentEventLiveHeader: React.FC<CurrentEventLiveHeaderProps> = ({
  event,
  isLoading,
  videoSrc,
}) => {
  const { isTabletDown } = useResponsive();
  const reduceMotion = useReducedMotion();
  const metrics = useLiveHeaderMetrics(event);
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();

  const eventImage = event?.imageUrl;
  const eventName = event?.name ?? "Evento ao Vivo";
  const eventDescription = event?.shortDescription ?? event?.description;
  const isLive = event?.status === "in_progress";

  const sizeKey = !expanded
    ? "compact"
    : isTabletDown
      ? "expandedTablet"
      : "expanded";
  const imageSize = IMAGE_SIZE[sizeKey];
  const spring = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 260, damping: 30 };
  const fade = { duration: reduceMotion ? 0 : 0.18, ease: "easeOut" as const };
  // colapso das ações: largura/altura em spring, opacidade em fade
  const collapseTransition = { default: spring, opacity: fade };

  return (
    <header
      className={styles.header}
      data-expanded={expanded}
      aria-busy={isLoading}
    >
      <LiveHeaderBackground videoSrc={videoSrc} />

      <div className={styles.content}>
        <div className={styles.inner}>
          <div className={styles.infoSection}>
            <motion.div
              className={styles.mediaColumn}
              initial={false}
              animate={{ width: imageSize.width }}
              transition={spring}
            >
              <motion.div
                className={styles.imageContainer}
                initial={false}
                animate={{ height: imageSize.height }}
                transition={spring}
              >
                {isLoading ? (
                  <div className={styles.imageSkeleton} />
                ) : eventImage ? (
                  <img
                    src={eventImage}
                    alt={eventName}
                    className={styles.eventImage}
                  />
                ) : (
                  <div className={styles.imagePlaceholder}>
                    <img
                      src={images.event_images.logo.santaavalia_event_vector_icon}
                      alt="Event"
                      className={styles.placeholderIcon}
                    />
                  </div>
                )}
              </motion.div>

              <LiveHeaderCollapse
                show={expanded}
                axis="height"
                transition={collapseTransition}
                className={styles.actionsBelow}
              >
                <LiveHeaderActions
                  event={event}
                  className={styles.actionsBelowCapsule}
                />
              </LiveHeaderCollapse>
            </motion.div>

            <div className={styles.details}>
              {isLoading ? (
                <>
                  <div className={styles.titleSkeleton} />
                  <div className={styles.descriptionSkeleton} />
                </>
              ) : (
                <>
                  <div className={styles.titleRow}>
                    <motion.h1
                      className={styles.title}
                      title={eventName}
                      initial={false}
                      animate={{ fontSize: TITLE_SIZE[sizeKey] }}
                      transition={spring}
                    >
                      {eventName}
                    </motion.h1>

                    {isLive && (
                      <span className={styles.liveBadge}>
                        <span className={styles.liveDot} aria-hidden="true" />
                        AO VIVO
                      </span>
                    )}
                  </div>

                  {event && (
                    <div id={detailsId} className={styles.detailsBody}>
                      <AnimatePresence initial={false} mode="wait">
                        {expanded ? (
                          <motion.div
                            key="expanded"
                            className={styles.expandedPanel}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ height: spring, opacity: fade }}
                          >
                            <div className={styles.expandedInner}>
                              {eventDescription && (
                                <p className={styles.description}>
                                  {eventDescription}
                                </p>
                              )}

                              <div className={styles.metricsRow}>
                                <LiveHeaderStats
                                  event={event}
                                  className={styles.statsRow}
                                />

                                {isLive && (
                                  <LiveHeaderSessionCard
                                    eventId={event.id}
                                    session={metrics.currentSession}
                                    nextOccurrence={metrics.nextOccurrence}
                                    className={styles.sessionCard}
                                  />
                                )}

                                {metrics.mode !== "none" && (
                                  <LiveHeaderCountdownCard
                                    countdown={metrics.countdown}
                                    progress={metrics.progress}
                                    mode={metrics.mode}
                                    className={styles.countdownCard}
                                  />
                                )}
                              </div>
                            </div>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="compact"
                            className={styles.compactPanel}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={fade}
                          >
                            <LiveHeaderCompactMetrics
                              event={event}
                              metrics={metrics}
                              isLive={isLive}
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          <LiveHeaderCollapse
            show={!expanded}
            axis="width"
            transition={collapseTransition}
            className={styles.actionsSection}
          >
            <LiveHeaderActions event={event} />
          </LiveHeaderCollapse>
        </div>
      </div>

      {!isLoading && event && (
        <LiveHeaderExpandToggle
          expanded={expanded}
          onToggle={() => setExpanded((prev) => !prev)}
          controlsId={detailsId}
        />
      )}
    </header>
  );
};

export default CurrentEventLiveHeader;
