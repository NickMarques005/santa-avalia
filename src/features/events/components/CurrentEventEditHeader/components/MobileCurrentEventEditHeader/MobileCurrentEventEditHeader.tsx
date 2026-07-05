import React from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { FiAlertCircle, FiEye, FiShare2 } from "react-icons/fi";
import { HiArrowLeft } from "react-icons/hi2";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
import styles from "./MobileCurrentEventEditHeader.module.scss";
import CurrentEventEditTabBar from "../../../CurrentEventEditTabBar";
import type { MobileCurrentEventEditHeaderProps } from "./types";
import images from "@/shared/utils/ui/images/images";
import { useCurrentEventHeaderData } from "../../hooks/useCurrentEventHeaderData";
import SkeletonContainer from "@/shared/components/feedback/skeleton/container/BaseSkeletonContainer";
import MobileCurrentEventEditHeaderSkeleton from "../MobileCurrentEventEditHeaderSkeleton";
import { useMobileCurrentEventHeaderAnimation } from "../../hooks/useMobileCurrentEventHeaderAnimation";
import { useMobileCurrentEventHeaderBehavior } from "../../hooks/useMobileCurrentEventHeaderBehavior";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import Button from "@/shared/components/controls/toggle/button/Button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import {
  EVENT_EDIT_HEADER_MORE_ACTIONS,
  EventEditHeaderMoreActionValue,
} from "@/features/events/constants/eventEditHeaderContent.actions";

const STATUS_LABELS: Record<string, string> = {
  draft: "Rascunho",
  upcoming: "Em breve",
  in_progress: "Em andamento",
  completed: "Concluído",
  cancelled: "Cancelado",
};

const StatusBadge = ({ status }: { status: string }) => (
  <span className={styles.statusBadge} data-status={status}>
    <span className={styles.statusDot} />
    {STATUS_LABELS[status] ?? status}
  </span>
);

const MobileCurrentEventEditHeader: React.FC<
  MobileCurrentEventEditHeaderProps
> = ({
  isLoading = false,
  currentEvent,
  notFound = false,
  progressMotion,
  backTo = CompleteDesktopPaths.WORKSPACE_MY_EVENTS,
  onVisualize,
  onShare,
  onMoreAction,
}) => {
  const { title, imgSrc } = useCurrentEventHeaderData(currentEvent?.event);
  const { expanded, handleToggle, progress } =
    useMobileCurrentEventHeaderBehavior({
      isLoading,
      notFound,
      collapseDelayMs: 200,
      externalProgress: progressMotion,
    });
  const { headerHeight, imageSize } =
    useMobileCurrentEventHeaderAnimation(progress);
  const { isMobileDown } = useResponsive();
  const shouldShowTabs = !isLoading && !notFound;

  const status = currentEvent?.event?.status;
  const onlineCount = currentEvent?.presence?.onlineCount ?? 0;

  const dropdownActions = [
    ...(isMobileDown
      ? [
          {
            value: "visualize" as EventEditHeaderMoreActionValue,
            label: "Visualizar evento",
            icon: FiEye,
          },
          {
            value: "share" as EventEditHeaderMoreActionValue,
            label: "Compartilhar",
            icon: FiShare2,
            hasBottomDivider: true,
          },
        ]
      : []),
    ...EVENT_EDIT_HEADER_MORE_ACTIONS,
  ];

  const titleShellVariants: Variants = {
    expanded: {
      maxHeight: 48,
      paddingTop: 12,
      paddingBottom: 12,
      opacity: 1,
      transition: { duration: 0.26, ease: [0.4, 0, 0.2, 1] },
    },
    collapsed: {
      maxHeight: 0,
      paddingTop: 0,
      paddingBottom: 0,
      opacity: 0,
      transition: { duration: 0.22, ease: [0.4, 0, 0.2, 1] },
    },
  };

  const titleContentVariants: Variants = {
    expanded: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.25 },
    },
    collapsed: {
      opacity: 0,
      y: 8,
      scale: 0.9,
      transition: { duration: 0.2 },
    },
  };

  return (
    <div className={"header-fixed-wrapper"}>
      <motion.header
        className={styles.header}
        aria-busy={isLoading}
        style={{ height: headerHeight }}
      >
        <div className={styles.gradientDecor} aria-hidden="true" />

        <div className={styles.content}>
          <div className={styles.headerActionToolbar}>
            <ButtonLink
              to={backTo}
              variant="outline"
              scheme="white"
              size="sm"
              radius="pill"
              leftIcon={HiArrowLeft}
              iconOnly
              aria-label="Voltar para eventos"
            />

            {!isLoading && !notFound && (
              <div className={styles.toolbarRight}>
                {!isMobileDown && (
                  <>
                    <Button
                      variant="outline"
                      scheme="white"
                      size="sm"
                      leftIcon={FiEye}
                      onClick={onVisualize}
                      iconOnly
                      aria-label="Visualizar evento"
                    />
                    <Button
                      variant="outline"
                      scheme="white"
                      size="sm"
                      leftIcon={FiShare2}
                      onClick={onShare}
                      iconOnly
                      aria-label="Compartilhar evento"
                    />
                  </>
                )}
                <ActionDropdown<EventEditHeaderMoreActionValue>
                  buttonVariant="outline"
                  buttonScheme="white"
                  dropdownVariant="light"
                  actions={dropdownActions}
                  onSelect={(v) => {
                    if (v === "visualize") {
                      onVisualize?.();
                    } else {
                      onMoreAction?.(v);
                    }
                  }}
                  dropdownMaxWidth={220}
                  iconOnly
                  showChevron={false}
                />
              </div>
            )}
          </div>

          {!notFound && !isLoading && (
            <div className={styles.headerContent}>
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
                whileTap={{ scale: 0.95 }}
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

                <div className={styles.chevronIndicator} aria-hidden>
                  {expanded ? (
                    <FaChevronDown color="currentColor" />
                  ) : (
                    <FaChevronUp color="currentColor" />
                  )}
                </div>
              </motion.div>

              <div className={styles.infoRow}>
                {status && <StatusBadge status={status} />}
                {status && <span className={styles.infoSep}>·</span>}
                <div className={styles.onlineInfo}>
                  <span className={styles.onlineDot} />
                  <span className={styles.onlineLabel}>
                    {onlineCount} online agora
                  </span>
                </div>
              </div>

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

          {isLoading && (
            <div className={styles.loadingContainer}>
              <MobileCurrentEventEditHeaderSkeleton expanded={expanded} />
            </div>
          )}

          <div
            className={styles.tabsRow}
            aria-hidden={!shouldShowTabs}
            style={{ pointerEvents: shouldShowTabs ? undefined : "none" }}
          >
            {isLoading ? (
              <SkeletonContainer
                loading
                variant="shimmer"
                opacity={0.25}
                borderRadius="8px"
                display="block"
                style={{ height: "48px", width: "100%" }}
              >
                <div style={{ height: "48px" }} />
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
