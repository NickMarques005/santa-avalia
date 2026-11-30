import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import MuiTooltip from "@/shared/mui/components/tooltip/MuiTooltip";
import { FiEye, FiShare2, FiEdit2 } from "react-icons/fi";
import { HiArrowLeft } from "react-icons/hi2";
import { FaClock, FaLocationDot, FaUsers } from "react-icons/fa6";
import {
  LuCalendar,
  LuTimer,
  LuFolderOpen,
  LuArchive,
  LuGlobe,
  LuGlobeLock,
} from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import Button from "@/shared/components/controls/toggle/button/Button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import styles from "./CurrentEventEditHeaderContent.module.scss";
import type { CurrentEventEditHeaderContentProps } from "./types";
import type { EventCompactMember } from "@/shared/types/event/event.view.types";
import { useEventPresence } from "@/features/events/subfeatures/edit/contexts/EditEventSocketContext";
import OnlineMembersPopover from "@/features/events/components/OnlineMembersPopover";
import {
  calcPeriodDuration,
  formatDateCompactLabel,
} from "@/shared/utils/date/formatDate";
import {
  formatEventPeriodLabel,
  formatEventStartTime,
} from "@/features/events/helpers/eventPeriodFormat";
import {
  actionsVariants,
  containerVariants,
  itemVariants,
} from "../../constants/headerContent.animations";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import clsx from "clsx";
import HelpButton from "@/features/documentation/components/HelpButton";
import {
  getEventEditHeaderMoreActions,
  EventEditHeaderMoreActionValue,
} from "@/features/events/constants/eventEditHeaderContent.actions";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { useEditEventPublication } from "@/features/events/subfeatures/edit/contexts/EditEventPublicationContext";
import { useEditEventLifecycle } from "@/features/events/subfeatures/edit/contexts/EditEventLifecycleContext";
import { useEditEventInfo } from "@/features/events/subfeatures/edit/contexts/EditEventInfoContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import EventPermissionGate from "@/features/events/subfeatures/edit/components/EventPermissionGate";
import { useEventProjectCount } from "@/features/events/hooks/useEventProjectCount";
import EventSetupPopover from "./components/EventSetupPopover";
import { getEventStatusDisplay } from "@/features/events/helpers/eventStatusDisplay";
import { useEventChecklistProgress } from "@/features/events/subfeatures/edit/pages/EditEventGeneralPage/hooks/useEventChecklistProgress";
import type { EventStatus } from "@/shared/types/event/event.structure.types";
import { getUnpublishLockReason } from "@/features/events/helpers/eventStatusHandler";

// Rótulo e tom vêm do mesmo helper do banner, só o formato muda (pill, sem dot)
const StatusBadge = ({ status }: { status: EventStatus }) => {
  const { label, tone } = getEventStatusDisplay(status);
  return (
    <span className={styles.statusBadge} data-tone={tone}>
      {label}
    </span>
  );
};

const ArchivedBadge = () => (
  <span className={styles.archivedBadge}>
    <LuArchive size={12} color="currentColor" />
    Arquivado
  </span>
);

interface ChipProps {
  icon: React.ElementType;
  label: string;
}

const Chip = ({ icon: Icon, label }: ChipProps) => (
  <div className={styles.chip}>
    <Icon size={13} color="currentColor" />
    <span>{label}</span>
  </div>
);

interface PresenceRowProps {
  showOnline: boolean;
  onlineCount: number;
  projectCount: number;
  onlineMembers: EventCompactMember[];
  onOpenPresence: () => void;
  presenceTriggerRef: React.RefObject<HTMLButtonElement | null>;
}

const PresenceRow = ({
  showOnline,
  onlineCount,
  projectCount,
  onlineMembers,
  onOpenPresence,
  presenceTriggerRef,
}: PresenceRowProps) => (
  <div className={styles.presenceRow}>
    {showOnline && (
      <>
        <button
          type="button"
          ref={presenceTriggerRef}
          className={styles.presenceOnline}
          onClick={onOpenPresence}
        >
          <div className={styles.onlineDot} />
          <AvatarGroup
            members={onlineMembers}
            count={onlineCount}
            maxVisible={3}
            hasLabel={false}
            size={24}
          />
          <span className={styles.presenceLabel}>{onlineCount} online agora</span>
        </button>
        <span className={styles.presenceSep}>|</span>
      </>
    )}
    <div className={styles.presenceItem}>
      <LuFolderOpen size={13} color="currentColor" />
      <span>{projectCount} projetos</span>
    </div>
  </div>
);

interface SetupProgressProps {
  label: string;
  percent: number;
  onOpen: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

const SetupProgress = ({ label, percent, onOpen, triggerRef }: SetupProgressProps) => (
  <button type="button" ref={triggerRef} className={styles.setupRow} onClick={onOpen}>
    <span className={styles.setupLabel}>{label}</span>
    <span className={styles.setupPercent}>{percent}% completo</span>
    <div className={styles.progressBar}>
      <motion.div
        className={styles.progressFill}
        initial={{ width: 0 }}
        animate={{ width: `${percent}%` }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
      />
    </div>
  </button>
);

const CurrentEventEditHeaderContent = ({
  currentEvent,
  backTo = CompleteDesktopPaths.WORKSPACE_MY_EVENTS,
  onVisualize,
  onShare,
  onMoreAction,
}: CurrentEventEditHeaderContentProps) => {
  const { isTabletLargeDown, isLaptopLargeDown } = useResponsive();
  const {
    requestPublish,
    requestUnpublish,
    isPublishing,
    isUnpublishing,
    publishReadiness,
  } = useEditEventPublication();
  const { requestDuplicate, requestLeaveEvent, requestReopen } = useEditEventLifecycle();
  const { open: openEditInfoPanel } = useEditEventInfo();
  const { canPublish, canDuplicate } = useEventManagementPermissions(
    currentEvent?.event,
  );
  const moreActions = getEventEditHeaderMoreActions({
    canDuplicate,
    canReopen: canPublish && currentEvent?.event?.status === "cancelled" && !currentEvent?.event?.isArchived,
  });
  const { onlineCount, onlineMembers, isPresenceReady, isEnabled: isPresenceOn } = useEventPresence();
  const [isPresenceOpen, setIsPresenceOpen] = useState(false);
  const presenceTriggerRef = useRef<HTMLButtonElement>(null);
  const [isSetupOpen, setIsSetupOpen] = useState(false);
  const setupTriggerRef = useRef<HTMLButtonElement>(null);
  const { count: projectCount } = useEventProjectCount(currentEvent?.event?.id);
  // Depois de publicado, o setup é substituído pelo progresso do evento (execução e conclusão)
  const eventProgress = useEventChecklistProgress(currentEvent?.event?.id ?? "");

  if (!currentEvent) return null;

  const { event } = currentEvent;
  const unpublishLock = event.isPublished ? getUnpublishLockReason(event.status) : undefined;
  const {
    name,
    shortDescription,
    status,
    location,
    period,
    memberIds,
    isArchived,
    isPublished,
  } = event;

  const memberCount = memberIds?.length ?? 0;

  const dateLabel =
    formatDateCompactLabel(period?.startDate) || "Data não informada";
  const timeLabel = formatEventStartTime(period) ?? "Horário não informado";
  const durationLabel =
    calcPeriodDuration(period?.startDate, period?.endDate ?? null) ??
    "Período não informado";
  const periodLabel = formatEventPeriodLabel(period) ?? durationLabel;

  const metaChips: { icon: React.ElementType; label: string }[] = [
    { icon: FaLocationDot, label: location?.name ?? "Local não informado" },
    { icon: LuCalendar, label: dateLabel },
    { icon: FaClock, label: timeLabel },
    {
      icon: FaUsers,
      label: `${memberCount} membro${memberCount !== 1 ? "s" : ""}`,
    },
    { icon: LuTimer, label: periodLabel },
  ];

  const renderActionsColumn = () => {
    return (
      <motion.div
        className={clsx(
          isLaptopLargeDown ? styles.mobileActionsCol : styles.actionsCol,
        )}
        variants={actionsVariants}
        initial="hidden"
        animate="visible"
      >
        <MuiTooltip
          title={canPublish ? (unpublishLock ?? "") : "Você não tem permissão para publicar este evento"}
          placement="bottom"
          arrow
          wrapperStyle={{ width: "100%" }}
        >
          <Button
            variant={"filled"}
            scheme={"white"}
            size="sm"
            leftIcon={isPublished ? LuGlobeLock : LuGlobe}
            onClick={isPublished ? requestUnpublish : requestPublish}
            loading={isPublished ? isUnpublishing : isPublishing}
            disabled={!canPublish || !!unpublishLock}
            width="100%"
            iconOnly={isTabletLargeDown}
          >
            {isPublished ? "Despublicar" : "Publicar"}
          </Button>
        </MuiTooltip>
        <Button
          variant="outline"
          scheme="white"
          size="sm"
          leftIcon={FiEye}
          onClick={onVisualize}
          width="100%"
          iconOnly={isTabletLargeDown}
        >
          Visualizar
        </Button>
        <EventPermissionGate require="canEditEvent">
          <Button
            variant="outline"
            scheme="white"
            size="sm"
            leftIcon={FiEdit2}
            onClick={openEditInfoPanel}
            width="100%"
            iconOnly={isTabletLargeDown}
          >
            Editar evento
          </Button>
        </EventPermissionGate>
        <Button
          variant="outline"
          scheme="white"
          size="sm"
          leftIcon={FiShare2}
          onClick={onShare}
          width={"100%"}
          iconOnly={isLaptopLargeDown}
        >
          Compartilhar
        </Button>
        <ActionDropdown<EventEditHeaderMoreActionValue>
          label="Mais ações"
          buttonVariant="outline"
          buttonScheme="white"
          dropdownVariant="light"
          actions={moreActions}
          onSelect={(v) => {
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
          containerDropdownStyle={{ width: "100%" }}
          iconOnly={isLaptopLargeDown}
          showChevron={!isLaptopLargeDown}
          toggleDropdownStyle={{
            width: "100%",
            justifyContent: "center",
          }}
        />
      </motion.div>
    );
  };

  return (
    <div className={styles.contentWrapper}>
      {/* INFO */}
      <motion.div
        className={styles.infoCol}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className={styles.headerActionsContainer}
          variants={itemVariants}
        >
          <ButtonLink
            to={backTo}
            variant="ghost"
            scheme="white"
            size="sm"
            radius="pill"
            leftIcon={HiArrowLeft}
            className={styles.backLink}
          >
            Voltar para eventos
          </ButtonLink>

          {isLaptopLargeDown && renderActionsColumn()}
        </motion.div>

        <motion.div className={styles.titleRow} variants={itemVariants}>
          <h1 className={styles.title}>{name}</h1>
          {status && <StatusBadge status={status} />}
          {isArchived && <ArchivedBadge />}
          <HelpButton
            slug="eventos/editor"
            size="xs"
            variant="outline"
            scheme="white"
            ariaLabel="Ajuda sobre o editor do evento"
          />
        </motion.div>

        {shortDescription && (
          <motion.p className={styles.subtitle} variants={itemVariants}>
            {shortDescription}
          </motion.p>
        )}

        <motion.div className={styles.chipsRow} variants={itemVariants}>
          {metaChips.map((chip, i) => (
            <Chip key={i} icon={chip.icon} label={chip.label} />
          ))}
        </motion.div>

        <motion.div className={styles.statusRow} variants={itemVariants}>
          <PresenceRow
            showOnline={isPresenceOn}
            onlineCount={onlineCount}
            projectCount={projectCount}
            onlineMembers={onlineMembers}
            onOpenPresence={() => setIsPresenceOpen(true)}
            presenceTriggerRef={presenceTriggerRef}
          />

          <SetupProgress
            label={isPublished ? "Progresso do evento" : "Setup do evento"}
            percent={isPublished ? (eventProgress.progress ?? 0) : publishReadiness.percent}
            onOpen={() => setIsSetupOpen(true)}
            triggerRef={setupTriggerRef}
          />
        </motion.div>
      </motion.div>

      {/* ACTIONS */}
      {!isLaptopLargeDown && renderActionsColumn()}

      <OnlineMembersPopover
        isOpen={isPresenceOpen}
        onClose={() => setIsPresenceOpen(false)}
        triggerRef={presenceTriggerRef}
        members={onlineMembers}
        onlineCount={onlineCount}
        isLoading={!isPresenceReady}
      />

      <EventSetupPopover
        isOpen={isSetupOpen}
        onClose={() => setIsSetupOpen(false)}
        triggerRef={setupTriggerRef}
        eventId={event.id}
        eventName={name}
        imageUrl={event.image?.url ?? undefined}
        percent={publishReadiness.percent}
        checks={publishReadiness.checks}
        warnings={publishReadiness.warnings}
        canPublish={publishReadiness.canPublish}
        isPublished={Boolean(isPublished)}
        isLoading={isPublished ? eventProgress.loadState.isLoading : publishReadiness.isLoading}
        progressPercent={eventProgress.progress}
        progressPhases={eventProgress.phases}
      />
    </div>
  );
};

export default CurrentEventEditHeaderContent;
