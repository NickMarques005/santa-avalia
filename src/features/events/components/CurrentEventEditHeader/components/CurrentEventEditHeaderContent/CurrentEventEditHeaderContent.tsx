import React from "react";
import { motion } from "framer-motion";
import { FiEye, FiShare2, FiEdit2 } from "react-icons/fi";
import { HiArrowLeft } from "react-icons/hi2";
import { FaClock, FaLocationDot, FaUsers } from "react-icons/fa6";
import {
  LuCalendar,
  LuTimer,
  LuFolderOpen,
  LuFilePenLine,
} from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import Button from "@/shared/components/controls/toggle/button/Button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import styles from "./CurrentEventEditHeaderContent.module.scss";
import type { CurrentEventEditHeaderContentProps } from "./types";
import type { EventCompactMember } from "@/features/events/types/event.view.types";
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
import { EVENT_EDIT_HEADER_MORE_ACTIONS, EventEditHeaderMoreActionValue } from "@/features/events/constants/eventEditHeaderContent.actions";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";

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
  onlineCount: number;
  projectCount: number;
  formsInEditCount: number;
  onlineMembers?: EventCompactMember[];
}

const PresenceRow = ({
  onlineCount,
  projectCount,
  formsInEditCount,
  onlineMembers = [],
}: PresenceRowProps) => (
  <div className={styles.presenceRow}>
    <div className={styles.presenceOnline}>
      <div className={styles.onlineDot} />
      <div className={styles.avatarStack}>
        {onlineMembers
          .slice(0, 3)
          .map((m) =>
            m.avatar ? (
              <img
                key={m.id}
                src={m.avatar}
                alt={m.name}
                className={styles.avatar}
              />
            ) : (
              <div
                key={m.id}
                className={styles.avatarFallback}
                title={m.name}
              />
            ),
          )}
      </div>
      <span className={styles.presenceLabel}>{onlineCount} online agora</span>
    </div>
    <span className={styles.presenceSep}>|</span>
    <div className={styles.presenceItem}>
      <LuFolderOpen size={13} color="currentColor" />
      <span>{projectCount} em projetos</span>
    </div>
    <span className={styles.presenceSep}>|</span>
    <div className={styles.presenceItem}>
      <LuFilePenLine size={13} color="currentColor" />
      <span>{formsInEditCount} formulários em edição</span>
    </div>
  </div>
);

const SetupProgress = ({ percent }: { percent: number }) => (
  <div className={styles.setupRow}>
    <span className={styles.setupLabel}>Setup do evento</span>
    <span className={styles.setupPercent}>{percent}% completo</span>
    <div className={styles.progressBar}>
      <motion.div
        className={styles.progressFill}
        initial={{ width: 0 }}
        animate={{ width: `${percent}%` }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
      />
    </div>
  </div>
);

const CurrentEventEditHeaderContent = ({
  currentEvent,
  backTo = CompleteDesktopPaths.WORKSPACE_MY_EVENTS,
  onVisualize,
  onEdit,
  onShare,
  onMoreAction,
}: CurrentEventEditHeaderContentProps) => {
  const { isTabletLargeDown, isLaptopLargeDown } = useResponsive();

  if (!currentEvent) return null;

  const { event, presence } = currentEvent;
  const {
    name,
    shortDescription,
    status,
    location,
    period,
    memberIds,
    members,
    setup,
  } = event;

  const memberCount = memberIds?.length ?? 0;

  const avatarMembers: EventCompactMember[] =
    presence?.onlineMembers ??
    members
      ?.slice(0, 5)
      ?.map((m) => ({ id: m.id, name: m.name, avatar: m.avatar })) ??
    [];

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
        <Button
          variant="outline"
          scheme="white"
          size="sm"
          leftIcon={FiEdit2}
          onClick={onEdit}
          width="100%"
          iconOnly={isTabletLargeDown}
        >
          Editar evento
        </Button>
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
          actions={EVENT_EDIT_HEADER_MORE_ACTIONS}
          onSelect={(v) => onMoreAction?.(v)}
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
        <motion.div className={styles.headerActionsContainer} variants={itemVariants}>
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

        <motion.div variants={itemVariants}>
          <PresenceRow
            onlineCount={presence?.onlineCount ?? 0}
            projectCount={presence?.projectCount ?? 0}
            formsInEditCount={presence?.formsInEditCount ?? 0}
            onlineMembers={avatarMembers}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <SetupProgress percent={setup?.percent ?? 0} />
        </motion.div>
      </motion.div>

      {/* ACTIONS */}
      {!isLaptopLargeDown && renderActionsColumn()}
    </div>
  );
};

export default CurrentEventEditHeaderContent;
