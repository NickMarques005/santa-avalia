import React, { useMemo } from "react";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./EditStatusSection.module.scss";
import EventStatusBadge from "@/shared/components/badge/EventStatusBadge";
import useEventCountdown from "@/features/event/hooks/view/useEventCountdown";
import { EditStatusSectionProps } from "./types";
import clsx from "clsx";
import FormSection from "@/shared/components/form/FormSection";

const formatDateCompact = (iso?: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "";

function formatCompactCountdown(c?: ReturnType<typeof useEventCountdown>["countdown"]) {
  if (!c) return "";
  if (c.isFinished) return "Encerrado";

  const parts: { value: number; label: string }[] = [];
  if (c.days) parts.push({ value: c.days, label: c.days === 1 ? "dia" : "dias" });
  if (c.hours) parts.push({ value: c.hours, label: c.hours === 1 ? "hora" : "horas" });
  if (c.minutes) parts.push({ value: c.minutes, label: c.minutes === 1 ? "min" : "mins" });
  if (!c.days && !c.hours) parts.push({ value: c.seconds, label: "seg" });

  return parts;
}

const EditStatusSection: React.FC<EditStatusSectionProps> = ({ currentEvent }) => {
  const { mode, countdown } = useEventCountdown(
    currentEvent?.period?.startDate ?? null,
    currentEvent?.period?.endDate ?? null
  );

  const isPublished = !!currentEvent?.isPublished;
  const statusKey = currentEvent?.status ?? (isPublished ? "upcoming" : "draft");
  const showCountdown = statusKey === "in_progress" || statusKey === "upcoming";

  const countdownParts = useMemo(() => {
    if (!showCountdown || !countdown) return null;
    return formatCompactCountdown(countdown);
  }, [showCountdown, countdown]);

  const countdownTitle = mode === "untilEnd" ? "Tempo restante" : "Começa em";

  return (
    <FormSection
      title="Status & Publicação"
      groupIcon={"MdOutlineDonutLarge"}
      groupIconSize={20}
      hasDivider={false}
      className={styles.wrapper}
    >
      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.iconBox}>
              <BaseIcon
                name={isPublished ? "ImFlag" : "MdEditSquare"}
                size={22}
                color="white"
              />
            </div>
            <div className={styles.headerText}>
              <span className={styles.headerLabel}>Publicação</span>
              <span className={clsx(styles.headerValue, isPublished && styles.published)}>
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
                  ? formatDateCompact(currentEvent.publishedAt)
                  : "Data de publicação não informada"
                : "Aguardando publicação"}
            </span>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.iconBox}>
              <BaseIcon name="BiSolidCalendarStar" size={22} color="white" />
            </div>
            <div className={styles.headerText}>
              <span className={styles.headerLabel}>Estado do Evento</span>
              <div className={styles.badgeWrapper}>
                <EventStatusBadge status={statusKey} isPublished={isPublished} />
              </div>
            </div>
          </div>

          {showCountdown && countdownParts && countdownParts !== "Encerrado" && (
            <div className={styles.cardBody}>
              <div className={styles.countdownHeader}>
                <BaseIcon name="FaClock" size={14} color="#666" />
                <span className={styles.countdownLabel}>{countdownTitle}</span>
              </div>
              <div className={styles.countdownGrid}>
                {Array.isArray(countdownParts) &&
                  countdownParts.map((part, index) => (
                    <div key={index} className={styles.timeUnit}>
                      <span className={styles.timeValue}>{part.value}</span>
                      <span className={styles.timeLabel}>{part.label}</span>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </FormSection>
  );
};

export default EditStatusSection;