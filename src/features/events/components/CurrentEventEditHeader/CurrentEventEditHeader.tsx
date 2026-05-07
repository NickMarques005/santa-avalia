import React from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { FiAlertCircle } from "react-icons/fi";
import styles from "./CurrentEventEditHeader.module.scss";
import CurrentEventEditTabBar from "../CurrentEventEditTabBar";
import type { CurrentEventEditHeaderProps } from "./types";
import images from "@/shared/utils/ui/images/images";
import { useCurrentEventHeaderData } from "./hooks/useCurrentEventHeaderData";
import {
  DEFAULT_DESKTOP_HEADER_EXPANDED_HEIGHT,
  useCurrentEventHeaderAnimation,
} from "./hooks/useCurrentEventHeaderAnimation";
import SkeletonContainer from "@/shared/components/feedback/skeleton/container/BaseSkeletonContainer";
import CurrentEventEditHeaderSkeleton from "./components/CurrentEventEditHeaderSkeleton";
import useCurrentEventHeaderBehavior from "./hooks/useCurrentEventHeaderBehavior";
import { HiChevronDown, HiChevronUp } from "react-icons/hi2";
import { FaClock, FaLocationDot, FaUsers } from "react-icons/fa6";
import { IconType } from "react-icons";

const CurrentEventEditHeader: React.FC<CurrentEventEditHeaderProps> = ({
  height = DEFAULT_DESKTOP_HEADER_EXPANDED_HEIGHT,
  wrapperRef,
  progressMotion,
  isLoading = false,
  currentEvent,
  notFound = false,
}) => {
  const {
    title,
    subtitle,
    imgSrc: eventImgSrcRaw,
    memberCount,
    periodLabel,
    meta,
  } = useCurrentEventHeaderData(currentEvent);

  const { style, transforms, expanded, setExpanded } =
    useCurrentEventHeaderAnimation({
      progressMotion,
      wrapperRef,
      expandedHeight: height,
    });

  const { handleFocus, handleBlur } = useCurrentEventHeaderBehavior({
    isLoading,
    notFound,
    setExpanded,
    collapseDelayMs: 120,
  });

  const metaItems: { icon: IconType; value: string }[] = [
    {
      icon: FaLocationDot,
      value:
        meta.locationName !== "" ? meta.locationName : "Local não informado",
    },
    {
      icon: FaClock,
      value: periodLabel !== "" ? periodLabel : "Período não informado",
    },
    {
      icon: FaUsers,
      value: `${memberCount} membro${memberCount > 1 ? "s" : ""}`,
    },
  ];

  const shouldShowTabs = !isLoading && !notFound;
  const mediaVariants: Variants = {
    collapsed: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.22,
      },
    },
    expandedByUser: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.22,
      },
    },
  };

  const handleMiniToggle = () => {
    if (isLoading || notFound) return;
    setExpanded(!expanded);
  };

  const currentMediaVariant = isLoading
    ? "collapsed"
    : expanded
      ? "expandedByUser"
      : "collapsed";
  const miniImageOpacity = isLoading ? 1 : expanded ? 0.05 : 1;

  return (
    <motion.header
      className={styles.header}
      style={{
        ...style,
        height: transforms.headerHeight,
      }}
      tabIndex={-1}
      aria-hidden={false}
      aria-busy={isLoading}
    >
      <div className={styles.gradientDecor} />

      <div className={styles.content}>
        <AnimatePresence initial={false} mode="wait">
          {!notFound && (
            <motion.div
              className={styles.inner}
              style={{
                pointerEvents: "auto",
                opacity: transforms.innerOpacity,
                y: transforms.innerTranslateY,
                scale: transforms.innerScale,
              }}
              initial={{
                opacity: 0,
                y: 8,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 8,
                scale: 0.98,
              }}
            >
              {isLoading ? (
                <CurrentEventEditHeaderSkeleton />
              ) : (
                <motion.div
                  className={styles.media}
                  variants={mediaVariants}
                  initial="collapsed"
                  animate={currentMediaVariant}
                  exit="collapsed"
                  style={{
                    pointerEvents: "auto",
                  }}
                >
                  {/* IMAGE */}
                  <div
                    className={styles.imageContainer}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  >
                    {eventImgSrcRaw ? (
                      <img
                        src={eventImgSrcRaw}
                        alt={title ? `${title} — imagem` : "Imagem do evento"}
                        className={styles.eventImage}
                        draggable={false}
                      />
                    ) : (
                      <motion.div
                        className={styles.imagePlaceholderContainer}
                        role="presentation"
                        initial={{
                          scale: 0.7,
                          borderRadius: "50%",
                        }}
                        animate={
                          expanded
                            ? {
                                scale: 1,
                                borderRadius: "18%",
                                transition: {
                                  type: "tween",
                                  duration: 0.28,
                                  ease: [0.0, 0.7, 0.2, 1],
                                },
                              }
                            : {
                                scale: 0.7,
                                borderRadius: "50%",
                                transition: {
                                  type: "tween",
                                  duration: 0.22,
                                  ease: [0.0, 0.6, 0.2, 1],
                                },
                              }
                        }
                        style={{
                          pointerEvents: "none",
                        }}
                      >
                        <img
                          src={
                            images.event_images.logo
                              .santaavalia_event_icon_transparency
                          }
                          alt="event-icon-default"
                          aria-hidden
                          className={styles.eventIconDefault}
                        />
                      </motion.div>
                    )}
                  </div>

                  <div className={styles.info}>
                    <h1 className={styles.title}>{title}</h1>
                    <p className={styles.subtitle}>
                      {subtitle ? subtitle : "Sem descrição"}
                    </p>
                    <div className={styles.metaRow}>
                      {metaItems.map((meta, idx) => (
                        <div key={idx} className={styles.metaItem}>
                          <div className={styles.metaIconContainer}>
                            {meta.icon && (
                              <meta.icon
                                size={14}
                                className={styles.metaIcon}
                                color="currentColor"
                              />
                            )}
                          </div>
                          <div className={styles.metaValue}>{meta.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div
          className={styles.tabsRow}
          aria-hidden={!shouldShowTabs}
          style={{
            pointerEvents: shouldShowTabs ? undefined : "none",
          }}
        >
          <div
            className={styles.tabsRowInner ?? ""}
            style={{
              width: "100%",
            }}
          >
            {isLoading ? (
              <SkeletonContainer
                loading
                variant="shimmer"
                opacity={0.25}
                borderRadius="8px"
                display="block"
                style={{
                  height: "48px",
                  width: "70%",
                }}
              >
                <div
                  style={{
                    height: "48px",
                  }}
                />
              </SkeletonContainer>
            ) : notFound ? (
              <div className={styles.tabsNotFoundFallback}>
                <div className={styles.tabsNotFoundInner}>
                  <FiAlertCircle
                    aria-hidden
                    className={styles.tabsNotFoundIcon}
                    size={28}
                  />
                  <span className={styles.tabsNotFoundText}>
                    Oops! Evento não encontrado.
                  </span>
                </div>
              </div>
            ) : (
              <CurrentEventEditTabBar variant="light" />
            )}
          </div>

          {!notFound && !isLoading && (
            <div
              className={styles.miniWrapper}
              role="button"
              tabIndex={0}
              aria-pressed={expanded}
              onClick={handleMiniToggle}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleMiniToggle();
                }
              }}
            >
              <div className={styles.miniImageContainer} aria-hidden={false}>
                <div className={styles.miniImageWrapper}>
                  {/* placeholder por baixo */}
                  <img
                    src={
                      images.event_images.logo
                        .santaavalia_event_icon_transparency
                    }
                    alt="placeholder"
                    className={styles.miniEventIconDefault}
                    draggable={false}
                  />
                  {eventImgSrcRaw && (
                    <motion.img
                      src={eventImgSrcRaw}
                      alt={
                        title
                          ? `${title} — mini imagem`
                          : "Mini imagem do evento"
                      }
                      className={styles.miniImage}
                      draggable={false}
                      animate={{
                        opacity: miniImageOpacity,
                      }}
                      transition={{
                        duration: 0.22,
                      }}
                    />
                  )}
                </div>

                <div className={styles.chevronIndicator} aria-hidden>
                  {expanded ? (
                    <HiChevronDown color="currentColor" />
                  ) : (
                    <HiChevronUp color="currentColor" />
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.header>
  );
};

export default CurrentEventEditHeader;
