import React, { useRef, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import MuiTooltip from "@/shared/mui/components/tooltip/MuiTooltip";
import { FiAlertCircle, FiEye, FiShare2 } from "react-icons/fi";
import { HiArrowLeft, HiBars3 } from "react-icons/hi2";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
import { LuGlobe, LuGlobeLock, LuLayoutList } from "react-icons/lu";
import styles from "./MobileCurrentEventEditHeader.module.scss";
import CurrentEventEditTabBar from "../../../CurrentEventEditTabBar";
import MobileEditEventSidebar from "@/features/events/subfeatures/edit/components/MobileEditEventSidebar";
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
  getEventEditHeaderMoreActions,
  EventEditHeaderMoreActionValue,
} from "@/features/events/constants/eventEditHeaderContent.actions";
import { useEditEventPublication } from "@/features/events/subfeatures/edit/contexts/EditEventPublicationContext";
import { useEditEventLifecycle } from "@/features/events/subfeatures/edit/contexts/EditEventLifecycleContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import { useEventPresence } from "@/features/events/subfeatures/edit/contexts/EditEventSocketContext";
import EventSetupPopover from "../CurrentEventEditHeaderContent/components/EventSetupPopover";
import { useEventChecklistProgress } from "@/features/events/subfeatures/edit/pages/EditEventGeneralPage/hooks/useEventChecklistProgress";
import OnlineMembersPopover from "@/features/events/components/OnlineMembersPopover";
import { getEventStatusDisplay } from "@/features/events/helpers/eventStatusDisplay";
import { getUnpublishLockReason } from "@/features/events/helpers/eventStatusHandler";
import type { EventStatus } from "@/shared/types/event/event.structure.types";

// Mesmo rótulo/tom do header desktop (helper único), em pill sem dot
const StatusBadge = ({ status }: { status: EventStatus }) => {
  const { label, tone } = getEventStatusDisplay(status);
  return (
    <span className={styles.statusBadge} data-tone={tone}>
      {label}
    </span>
  );
};

interface SetupProgressProps {
  label: string;
  percent: number;
  onOpen: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

const SetupProgress = ({
  label,
  percent,
  onOpen,
  triggerRef,
}: SetupProgressProps) => (
  <button
    type="button"
    ref={triggerRef}
    className={styles.setupRow}
    onClick={onOpen}
  >
    <span className={styles.setupLabel}>{label}</span>
    <div className={styles.progressBar}>
      <motion.div
        className={styles.progressFill}
        initial={{ width: 0 }}
        animate={{ width: `${percent}%` }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
    <span className={styles.setupPercent}>{percent}%</span>
  </button>
);

const MobileCurrentEventEditHeader: React.FC<
  MobileCurrentEventEditHeaderProps
> = ({
  isLoading = false,
  currentEvent,
  notFound = false,
  progressMotion,
  backTo = CompleteDesktopPaths.WORKSPACE_MY_EVENTS,
  onOpenAppMenu,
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
  const { isMobileDown, isMobileLargeDown } = useResponsive();
  const { headerHeight, imageSize } = useMobileCurrentEventHeaderAnimation(
    progress,
    isMobileLargeDown,
  );
  const shouldShowTabs = !isLoading && !notFound && !isMobileLargeDown;
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const status = currentEvent?.event?.status;
  const isPublished = currentEvent?.event?.isPublished;
  const unpublishLock = isPublished ? getUnpublishLockReason(status) : undefined;
  const { onlineCount, onlineMembers, isPresenceReady, isEnabled: isPresenceOn } = useEventPresence();
  const [isPresenceOpen, setIsPresenceOpen] = useState(false);
  const presenceTriggerRef = useRef<HTMLButtonElement>(null);

  const {
    requestPublish,
    requestUnpublish,
    isPublishing,
    isUnpublishing,
    publishReadiness,
  } = useEditEventPublication();
  const { requestDuplicate, requestLeaveEvent, requestReopen } = useEditEventLifecycle();
  const { canPublish, canDuplicate } =
    useEventManagementPermissions(currentEvent?.event);
  const [isSetupOpen, setIsSetupOpen] = useState(false);
  const setupTriggerRef = useRef<HTMLButtonElement>(null);
  // Depois de publicado, o setup é substituído pelo progresso do evento (execução e conclusão)
  const eventProgress = useEventChecklistProgress(currentEvent?.event?.id ?? "");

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
    ...getEventEditHeaderMoreActions({
      canDuplicate,
      canReopen: canPublish && currentEvent?.event?.status === "cancelled" && !currentEvent?.event?.isArchived,
    }),
  ];

  const titleShellVariants: Variants = {
    // maxHeight cobre título (até 2 linhas) + infoRow (status/online) + a
    // linha de setup do evento — as três só aparecem juntas quando expandido,
    // nessa ordem (ver conteúdo do shell abaixo).
    expanded: {
      maxHeight: 140,
      paddingTop: 6,
      paddingBottom: 6,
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
            <div className={styles.toolbarLeft}>
              {onOpenAppMenu && (
                <Button
                  variant="outline"
                  scheme="white"
                  size="sm"
                  radius="pill"
                  leftIcon={HiBars3}
                  iconOnly
                  onClick={onOpenAppMenu}
                  aria-label="Abrir menu do app"
                />
              )}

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

              {isMobileLargeDown && !isLoading && !notFound && (
                <Button
                  variant="outline"
                  scheme="white"
                  size="sm"
                  radius="pill"
                  leftIcon={LuLayoutList}
                  iconOnly
                  onClick={() => setIsSidebarOpen(true)}
                  aria-label="Abrir navegação de edição do evento"
                />
              )}
            </div>

            {!isLoading && !notFound && (
              <div className={styles.toolbarRight}>
                <MuiTooltip
                  title={
                    canPublish
                      ? (unpublishLock ?? "")
                      : "Você não tem permissão para publicar este evento"
                  }
                  placement="bottom"
                  arrow
                >
                  <Button
                    variant={isPublished ? "outline" : "filled"}
                    scheme={isPublished ? "white" : "primary"}
                    size="sm"
                    leftIcon={isPublished ? LuGlobeLock : LuGlobe}
                    onClick={isPublished ? requestUnpublish : requestPublish}
                    loading={isPublished ? isUnpublishing : isPublishing}
                    disabled={!canPublish || !!unpublishLock}
                    iconOnly
                    aria-label={
                      isPublished ? "Despublicar evento" : "Publicar evento"
                    }
                  />
                </MuiTooltip>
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
                      return;
                    }
                    if (v === "reopen") {
                      requestReopen();
                      return;
                    }
                    if (v === "duplicate") {
                      requestDuplicate();
                      return;
                    }
                    if (v === "leave_event") {
                      requestLeaveEvent();
                      return;
                    }
                    onMoreAction?.(v);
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

                    <motion.div
                      className={styles.infoRow}
                      variants={titleContentVariants}
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                    >
                      {status && <StatusBadge status={status} />}
                      {isPresenceOn && (
                        <>
                          {status && <span className={styles.infoSep}>·</span>}
                          <button
                            type="button"
                            ref={presenceTriggerRef}
                            className={styles.onlineInfo}
                            onClick={() => setIsPresenceOpen(true)}
                          >
                            <span className={styles.onlineDot} />
                            <span className={styles.onlineLabel}>
                              {onlineCount} online agora
                            </span>
                          </button>
                        </>
                      )}
                    </motion.div>

                    <motion.div
                      className={styles.setupWrapper}
                      variants={titleContentVariants}
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                    >
                      <SetupProgress
                        label={isPublished ? "Progresso" : "Setup"}
                        percent={
                          isPublished
                            ? (eventProgress.progress ?? 0)
                            : publishReadiness.percent
                        }
                        onOpen={() => setIsSetupOpen(true)}
                        triggerRef={setupTriggerRef}
                      />
                    </motion.div>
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

          {!isMobileLargeDown && (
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
          )}
        </div>
      </motion.header>

      <MobileEditEventSidebar
        open={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {!isLoading && !notFound && currentEvent?.event && (
        <EventSetupPopover
          isOpen={isSetupOpen}
          onClose={() => setIsSetupOpen(false)}
          triggerRef={setupTriggerRef}
          eventId={currentEvent.event.id}
          eventName={currentEvent.event.name}
          imageUrl={currentEvent.event.image?.url ?? undefined}
          percent={publishReadiness.percent}
          checks={publishReadiness.checks}
          warnings={publishReadiness.warnings}
          canPublish={publishReadiness.canPublish}
          isPublished={Boolean(isPublished)}
          isLoading={
            isPublished
              ? eventProgress.loadState.isLoading
              : publishReadiness.isLoading
          }
          progressPercent={eventProgress.progress}
          progressPhases={eventProgress.phases}
        />
      )}

      {!isLoading && !notFound && (
        <OnlineMembersPopover
          isOpen={isPresenceOpen}
          onClose={() => setIsPresenceOpen(false)}
          triggerRef={presenceTriggerRef}
          members={onlineMembers}
          onlineCount={onlineCount}
          isLoading={!isPresenceReady}
        />
      )}
    </div>
  );
};

export default MobileCurrentEventEditHeader;
