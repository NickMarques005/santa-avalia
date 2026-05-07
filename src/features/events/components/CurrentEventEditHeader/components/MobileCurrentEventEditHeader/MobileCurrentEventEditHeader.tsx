import React from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { FiAlertCircle } from "react-icons/fi";
import styles from "./MobileCurrentEventEditHeader.module.scss";
import CurrentEventEditTabBar from "../../../CurrentEventEditTabBar";
import type { MobileCurrentEventEditHeaderProps } from "./types";
import images from "@/shared/utils/ui/images/images";
import { useCurrentEventHeaderData } from "../../hooks/useCurrentEventHeaderData";
import SkeletonContainer from "@/shared/components/feedback/skeleton/container/BaseSkeletonContainer";
import MobileCurrentEventEditHeaderSkeleton from "../MobileCurrentEventEditHeaderSkeleton";
import { useMobileCurrentEventHeaderAnimation } from "../../hooks/useMobileCurrentEventHeaderAnimation";
import { useMobileCurrentEventHeaderBehavior } from "../../hooks/useMobileCurrentEventHeaderBehavior";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";

const MobileCurrentEventEditHeader: React.FC<
  MobileCurrentEventEditHeaderProps
> = ({ isLoading = false, currentEvent, notFound = false, progressMotion }) => {
  const { title, imgSrc } = useCurrentEventHeaderData(currentEvent);
  const { expanded, handleToggle, progress } =
    useMobileCurrentEventHeaderBehavior({
      isLoading,
      notFound,
      collapseDelayMs: 200,
      externalProgress: progressMotion,
    });
  const { headerHeight, imageSize } =
    useMobileCurrentEventHeaderAnimation(progress);
  const shouldShowTabs = !isLoading && !notFound;
  const titleShellVariants: Variants = {
    expanded: {
      maxHeight: 48,
      paddingTop: 12,
      paddingBottom: 12,
      opacity: 1,
      transition: {
        duration: 0.26,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    collapsed: {
      maxHeight: 0,
      paddingTop: 0,
      paddingBottom: 0,
      opacity: 0,
      transition: {
        duration: 0.22,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };
  const titleContentVariants: Variants = {
    expanded: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.25,
      },
    },
    collapsed: {
      opacity: 0,
      y: 8,
      scale: 0.9,
      transition: {
        duration: 0.2,
      },
    },
  };
  return (
    <div className={"header-fixed-wrapper"}>
      <motion.header
        className={styles.header}
        aria-busy={isLoading}
        style={{
          height: headerHeight,
        }}
      >
        <div className={styles.gradientDecor} aria-hidden="true" />

        <div className={styles.content}>
          {/* Content normal */}
          {!notFound && !isLoading && (
            <div className={styles.headerContent}>
              {/* Image Container (clicável) */}
              <motion.div
                className={styles.imageContainer}
                style={{
                  width: imageSize,
                  aspectRatio: "4 / 2.6",
                  maxWidth: "100%",
                }}
                onClick={handleToggle}
                role="button"
                tabIndex={0}
                aria-expanded={expanded}
                aria-label={
                  expanded
                    ? "Recolher informações do evento"
                    : "Expandir informações do evento"
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleToggle();
                  }
                }}
                whileTap={{
                  scale: 0.95,
                }}
              >
                {imgSrc ? (
                  <div className={styles.imageWrapper}>
                    <img
                      src={imgSrc}
                      alt={title ? `${title} — imagem` : "Imagem do evento"}
                      className={styles.eventImage}
                      draggable={false}
                    />
                  </div>
                ) : (
                  <div className={styles.imagePlaceholder}>
                    <img
                      src={
                        images.event_images.logo
                          .santaavalia_event_icon_transparency
                      }
                      alt="event-icon-default"
                      aria-hidden
                      className={styles.eventIconDefault}
                    />
                  </div>
                )}

                {/* Chevron indicator */}
                <div className={styles.chevronIndicator} aria-hidden>
                  {expanded ? (
                    <FaChevronDown color="currentColor" />
                  ) : (
                    <FaChevronUp color="currentColor" />
                  )}
                </div>
              </motion.div>

              {/* AnimatePresence garante que o exit animation rode antes de remover do DOM */}
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    key="titleShell"
                    className={styles.titleShell}
                    variants={titleShellVariants}
                    initial="collapsed"
                    animate="expanded"
                    exit="collapsed"
                  >
                    <motion.h1
                      className={styles.title}
                      variants={titleContentVariants}
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                    >
                      {title}
                    </motion.h1>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Loading state */}
          {isLoading && (
            <div className={styles.loadingContainer}>
              <MobileCurrentEventEditHeaderSkeleton expanded={expanded} />
            </div>
          )}

          {/* TabBar */}
          <div
            className={styles.tabsRow}
            aria-hidden={!shouldShowTabs}
            style={{
              pointerEvents: shouldShowTabs ? undefined : "none",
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
                  width: "100%",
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
                    size={24}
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
        </div>
      </motion.header>
    </div>
  );
};

export default MobileCurrentEventEditHeader;
