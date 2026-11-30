import React from "react";
import styles from "./CurrentEventInfoSection.module.scss";
import images from "@/shared/utils/ui/images/images";
import { CurrentEventInfoSectionProps } from "./types";
import { MdLocationOn, MdCalendarToday } from "react-icons/md";
import { FaUsers } from "react-icons/fa6";
import { IoBookmark } from "react-icons/io5";
import { RiEarthLine } from "react-icons/ri";
import { formatPeriodLabel } from "@/shared/utils/date/formatDate";
import { getEventStatusDisplay } from "@/features/events/helpers/eventStatusDisplay";
import { getScheduledEndAt } from "@/features/events/helpers/getScheduledEndAt.helper";
import type { EventStatus } from "@/features/events/types/event.structure.types";

// "às 17:00" no mesmo dia; "em 28/11 às 17:00" quando termina em outro dia.
const formatEndLabel = (iso: string | null): string | null => {
  if (!iso) return null;
  const end = new Date(iso);
  if (Number.isNaN(end.getTime())) return null;
  const time = end.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  if (end.toDateString() === new Date().toDateString()) return `às ${time}`;
  const day = end.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
  return `em ${day} às ${time}`;
};

const CurrentEventInfoSection: React.FC<CurrentEventInfoSectionProps> = ({
  eventView,
  isLoading,
  isSaved,
}) => {
  const status = (eventView?.status ?? null) as EventStatus | null;
  const statusDisplay = getEventStatusDisplay(status);
  const StatusIcon = statusDisplay.icon;
  const isLive = status === "in_progress";
  const endLabel = isLive ? formatEndLabel(getScheduledEndAt(eventView)) : null;
  const eventImage = eventView?.imageUrl;
  const eventName = eventView?.name ?? "Evento";
  const eventShortDescription =
    eventView?.shortDescription || "Descrição curta não disponível";
  const membersCount = eventView?.memberCount ?? 0;
  const periodLabel = eventView?.period?.startDate
    ? formatPeriodLabel(eventView.period.startDate, eventView.period.endDate)
    : null;

  return (
    <div className={styles.eventInfoSection}>
      <div className={styles.eventImageContainer}>
        {isLoading ? (
          <div className={styles.imageSkeleton} />
        ) : eventImage ? (
          <img src={eventImage} alt={eventName} className={styles.eventImage} />
        ) : (
          <div className={styles.imagePlaceholder}>
            <img
              src={images.event_images.logo.santaavalia_event_vector_icon}
              alt=""
              className={styles.placeholderIcon}
            />
          </div>
        )}
      </div>

      <div className={styles.eventDetails}>
        {isLoading ? (
          <>
            <div className={styles.titleSkeleton} />
            <div className={styles.descriptionSkeleton} />
            <div className={styles.metaSkeleton} />
          </>
        ) : (
          <>
            {isLive && (
              <div className={styles.liveStrip} role="status">
                <span className={styles.liveTag}>
                  <StatusIcon size={14} className={styles.liveIcon} />
                  Ao vivo
                </span>
                <span className={styles.liveText}>
                  Evento em andamento{endLabel ? ` · encerra ${endLabel}` : ""}
                </span>
              </div>
            )}

            <h1 className={styles.eventTitle}>{eventName}</h1>
            <p className={styles.eventDescription}>{eventShortDescription}</p>

            <div className={styles.metadataRow}>
              {/* Em andamento já tem a faixa "Ao vivo" acima do título. */}
              {status && status !== "draft" && !isLive && (
                <span
                  className={`${styles.metaBadge} ${styles.statusBadge}`}
                  data-tone={statusDisplay.tone}
                >
                  <StatusIcon size={13} />
                  {statusDisplay.label}
                </span>
              )}

              {isSaved && (
                <span className={styles.metaBadge}>
                  <IoBookmark size={13} />
                  Salvo
                </span>
              )}

              {eventView?.isPublished && (
                <span className={styles.metaBadge}>
                  <RiEarthLine size={13} />
                  Publicado
                </span>
              )}

              {periodLabel && (
                <span className={styles.metaBadge}>
                  <MdCalendarToday size={14} />
                  {periodLabel.main}
                  {periodLabel.sub ? ` · ${periodLabel.sub}` : ""}
                </span>
              )}

              {eventView?.location?.name && (
                <span className={styles.metaBadge}>
                  <MdLocationOn size={14} />
                  {eventView.location.name}
                </span>
              )}

              {membersCount > 0 && (
                <span className={styles.metaBadge}>
                  <FaUsers size={14} />
                  {membersCount} {membersCount === 1 ? "membro" : "membros"}
                </span>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CurrentEventInfoSection;
