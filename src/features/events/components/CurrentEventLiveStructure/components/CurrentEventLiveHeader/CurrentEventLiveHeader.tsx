import React, { useCallback, useEffect, useId, useRef, useState } from "react";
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

const IMAGE_SIZE = {
  compact: { width: 126, height: 80 },
  expanded: { width: 264, height: 140 },
  expandedTablet: { width: 160, height: 90 },
} as const;

const TITLE_SIZE = {
  compact: "1.45rem",
  expanded: "1.85rem",
  expandedTablet: "1.55rem",
} as const;

// padding do .content (top/right/bottom, rem) por breakpoint; animado junto com o
// resto no mesmo tween, não por transition de CSS
const CONTENT_PADDING = {
  desktop: { compact: [1.2, 2, 2.25], expanded: [1.75, 2.5, 2.5] },
  laptop: { compact: [0.875, 1.5, 1.75], expanded: [1.5, 2, 2.25] },
  tablet: { compact: [0.75, 1.25, 1.75], expanded: [1.25, 1.5, 2.25] },
} as const;

// espelhado em .infoSection (flex-basis): abaixo de INFO_BASIS + largura das ações,
// o flex-wrap manda as ações pra linha de baixo
const INFO_BASIS = 520;

const TOGGLE_DURATION = 0.45;
const TOGGLE_EASE = [0.4, 0, 0.2, 1] as const;

const CurrentEventLiveHeader: React.FC<CurrentEventLiveHeaderProps> = ({
  event,
  isLoading,
  videoSrc,
}) => {
  const { isTabletDown, isTabletLargeDown, isLaptopDown } = useResponsive();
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
  const [padTop, padSide, padBottom] =
    CONTENT_PADDING[isTabletDown ? "tablet" : isLaptopDown ? "laptop" : "desktop"][
      expanded ? "expanded" : "compact"
    ];
  // tudo (imagem, título, ações, painéis) usa o mesmo tween: um único movimento
  const spring = reduceMotion
    ? { duration: 0 }
    : { duration: TOGGLE_DURATION, ease: TOGGLE_EASE };
  const fade = { duration: reduceMotion ? 0 : TOGGLE_DURATION / 2, ease: "easeOut" as const };
  const collapseTransition = { default: spring, opacity: fade };

  // altura do detailsBody segue o painel atual (medida), em vez de cada painel animar a sua
  const [panelHeight, setPanelHeight] = useState<number>();
  const [toggling, setToggling] = useState(false);

  // As ações animam a própria largura; com flex-wrap, essa largura cruzaria o limite
  // de quebra no meio da animação e elas pulariam de linha. Então a quebra é medida
  // em repouso (ações montadas, nada animando) e travada via data-wrapped.
  const innerRef = useRef<HTMLDivElement>(null);
  const [wrapped, setWrapped] = useState(false);
  const measureWrapped = useCallback(() => {
    const inner = innerRef.current;
    const actions = inner?.lastElementChild;
    if (!inner || inner.children.length < 2 || !(actions instanceof HTMLElement)) return;
    setWrapped(inner.clientWidth < INFO_BASIS + actions.offsetWidth);
  }, []);
  const canMeasure = !expanded && !toggling;
  useEffect(() => {
    const inner = innerRef.current;
    if (!canMeasure || !inner) return;
    measureWrapped();
    const observer = new ResizeObserver(measureWrapped);
    observer.observe(inner);
    return () => observer.disconnect();
  }, [canMeasure, measureWrapped]);
  const panelObserver = useRef<ResizeObserver | null>(null);
  const measurePanel = useCallback((node: HTMLDivElement | null) => {
    panelObserver.current?.disconnect();
    if (!node) return;
    panelObserver.current = new ResizeObserver(([entry]) =>
      setPanelHeight(entry.target.getBoundingClientRect().height),
    );
    panelObserver.current.observe(node);
  }, []);

  return (
    <header
      className={styles.header}
      data-expanded={expanded}
      aria-busy={isLoading}
    >
      <LiveHeaderBackground videoSrc={videoSrc} />

      <motion.div
        className={styles.content}
        initial={false}
        animate={{
          paddingTop: `${padTop}rem`,
          paddingBottom: `${padBottom}rem`,
          paddingLeft: `${padSide}rem`,
          paddingRight: `${padSide}rem`,
        }}
        transition={spring}
      >
        <div ref={innerRef} className={styles.inner} data-wrapped={wrapped}>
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
                {/* largura final fixa: o wrap do capsule não muda enquanto a coluna cresce */}
                <div
                  className={styles.actionsBelowInset}
                  style={{ width: imageSize.width }}
                >
                  <LiveHeaderActions
                    event={event}
                    className={styles.actionsBelowCapsule}
                    stackedBack={isTabletLargeDown}
                  />
                </div>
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
                    <motion.div
                      id={detailsId}
                      className={styles.detailsBody}
                      initial={false}
                      animate={{ height: panelHeight ?? "auto" }}
                      transition={toggling ? spring : { duration: 0 }}
                      style={{ overflow: toggling ? "hidden" : "visible" }}
                      onAnimationComplete={() => setToggling(false)}
                    >
                      <div ref={measurePanel}>
                      <AnimatePresence initial={false} mode="popLayout">
                        {expanded ? (
                          <motion.div
                            key="expanded"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={fade}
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
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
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
                    </motion.div>
                  )}
                </>
              )}
            </div>
          </div>

          <LiveHeaderCollapse
            show={!expanded}
            // na linha própria, colapsar só a largura deixaria a altura (e o gap) da
            // linha até o fim da saída e ela sumiria de uma vez, travando o final
            axis={wrapped ? "both" : "width"}
            transition={collapseTransition}
            className={styles.actionsSection}
          >
            <div className={styles.actionsInset}>
              <LiveHeaderActions event={event} />
            </div>
          </LiveHeaderCollapse>
        </div>
      </motion.div>

      {!isLoading && event && (
        <LiveHeaderExpandToggle
          expanded={expanded}
          onToggle={() => {
            setToggling(true);
            setExpanded((prev) => !prev);
          }}
          controlsId={detailsId}
        />
      )}
    </header>
  );
};

export default CurrentEventLiveHeader;
