// src/features/event/components/EditStatusSection.tsx
import React from "react";
import styles from "./EditStatusSection.module.scss";
import EventStatusBadge from "@/shared/components/primitives/badge/EventStatusBadge";
import { EditStatusSectionProps } from "./types";
import clsx from "clsx";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import useEventCountdown from "@/shared/hooks/event/useEventCountdown";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import DefaultCountdownBanner from "@/shared/components/feedback/banner/DefaultCountdownBanner";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { EventStatus } from "@/shared/types/features/event/event.structure.types";
import { FaFlag, FaStar } from "react-icons/fa6";
import { MdEditSquare, MdOutlineDonutLarge } from "react-icons/md";

type StatusConfig = {
  label: string;
  color: string;
};

const STATUS_CONFIG: Record<EventStatus, StatusConfig> = {
  upcoming: {
    label: "Pendente",
    color: "#c31432",
  },
  in_progress: {
    label: "Em Andamento",
    color: "#d97706",
  },
  completed: {
    label: "Concluído",
    color: "#16a34a",
  },
  cancelled: {
    label: "Cancelado",
    color: "#7f1d1d",
  },
  draft: {
    label: "Em desenvolvimento",
    color: "#64748b",
  },
};

const EditStatusSection: React.FC<EditStatusSectionProps> = ({
  currentEvent,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const { mode, countdown } = useEventCountdown(
    currentEvent?.period?.startDate ?? null,
    currentEvent?.period?.endDate ?? null,
  );
  const isPublished = !!currentEvent?.isPublished;
  const statusKey = (currentEvent?.status ??
    (isPublished ? "upcoming" : "draft")) as EventStatus;
  const showCountdown = statusKey === "in_progress" || statusKey === "upcoming";
  const statusInfo = STATUS_CONFIG[statusKey] ?? STATUS_CONFIG.draft;
  const eventStatusLabel = statusInfo.label;
  return (
    <div className={styles.sectionWrapper}>
      <ContentSection
        title="Status & Publicação"
        groupIcon={MdOutlineDonutLarge}
        groupIconSize={20}
        hasDivider={false}
      >
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.iconBox}>
                {isPublished ? (
                  <FaFlag color="currentColor" />
                ) : (
                  <MdEditSquare color="currentColor" />
                )}
              </div>
              <div className={styles.headerText}>
                <span className={styles.headerLabel}>Publicação</span>
                <span
                  className={clsx(styles.headerValue)}
                  style={{
                    color: isPublished ? "#c31432" : "#b75a69ff",
                  }}
                >
                  {isPublished ? "Publicado" : "Rascunho"}
                </span>
              </div>
            </div>
            <div className={styles.cardBody}>
              <span className={styles.dateLabel}>
                {isPublished ? "Publicado em" : "Status"}
              </span>
              <span className={styles.dateValue}>
                {isPublished
                  ? currentEvent.publishedAt
                    ? formatDateCompactLabel(currentEvent.publishedAt)
                    : "Data de publicação não informada"
                  : "Aguardando publicação"}
              </span>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.iconBox}>
                <FaStar size={22} color="currentColor" />
              </div>
              <div className={styles.headerText}>
                <span className={styles.headerLabel}>Estado do Evento</span>

                <span
                  className={styles.headerValue}
                  style={{
                    color: statusInfo.color,
                    background: "none",
                    WebkitBackgroundClip: "unset",
                  }}
                >
                  {eventStatusLabel}
                </span>
              </div>
            </div>
            <div className={styles.cardBody}>
              <div className={styles.badgeWrapper}>
                <EventStatusBadge
                  status={statusKey}
                  isPublished={isPublished}
                  fullWidth
                />
              </div>
            </div>
          </div>
        </div>

        {showCountdown && (
          <DefaultCountdownBanner
            isMobile={isMobileLargeDown}
            countdown={countdown}
            mode={mode === "untilEnd" ? "untilEnd" : "untilStart"}
          />
        )}
      </ContentSection>
    </div>
  );
};

export default EditStatusSection;
