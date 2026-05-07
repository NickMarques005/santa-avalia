import React from "react";
import styles from "./DefaultEventGridCard.module.scss";
import type {
  EventImage,
  EventLocation,
} from "@/shared/types/features/event/event.structure.types";
import images from "@/shared/utils/ui/images/images";
import EventCardDropdown from "../shared/EventCardDropdown";
import { DefaultEventGridCardProps } from "./types";
import {
  FaClock,
  FaFolderOpen,
  FaLocationDot,
  FaUsers,
} from "react-icons/fa6";
import { TbCalendarEvent, TbEdit } from "react-icons/tb";

function getImageUrl(image?: string | EventImage | null): string | undefined {
  if (!image) return undefined;
  if (typeof image === "string") return image;
  if (
    (image as EventImage).url &&
    typeof (image as EventImage).url === "string"
  ) {
    return (image as EventImage).url;
  }
  return undefined;
}

const formatDateRange = (start?: string | null, end?: string | null) => {
  if (!start && !end) return null;
  try {
    if (start && end) {
      const s = new Date(start).toLocaleDateString();
      const e = new Date(end).toLocaleDateString();
      return `${s} - ${e}`;
    }
    if (start) return new Date(start).toLocaleDateString();
    if (end) return new Date(end).toLocaleDateString();
  } catch {
    return null;
  }
  return null;
};

const getStartDayAndMonth = (start?: string | null) => {
  if (!start) return null;
  try {
    const d = new Date(start);
    if (Number.isNaN(d.getTime())) return null;
    const day = d.getDate();
    let monthRaw = d.toLocaleString("pt-BR", {
      month: "short",
    }); // "jun."
    monthRaw = monthRaw.replace(".", "");
    const month =
      monthRaw.charAt(0).toUpperCase() + monthRaw.slice(1).toLowerCase(); // "Jun"
    return {
      day,
      month,
    };
  } catch {
    return null;
  }
};

const DefaultEventGridCard: React.FC<DefaultEventGridCardProps> = ({
  event,
  currentUser,
  onClick,
}) => {
  const imageUrl = getImageUrl(event.image);
  const hasValidImage = !!imageUrl;
  const isSketch = !event.isPublished;

  // period dates (defensive)
  const startDate = event.period?.startDate ?? null;
  const endDate = event.period?.endDate ?? null;
  const dateRange = formatDateRange(
    startDate ?? undefined,
    endDate ?? undefined,
  );
  const startDayMonth = getStartDayAndMonth(startDate ?? undefined);

  // location display
  let locationLabel = "Escolha um local";
  if (event.location) {
    if (typeof event.location === "string") locationLabel = event.location;
    else if ((event.location as EventLocation).name)
      locationLabel = (event.location as EventLocation).name!;
    else if ((event.location as EventLocation).address)
      locationLabel = (event.location as EventLocation).address!;
  }
  const projectCount = Array.isArray(event.projectIds)
    ? event.projectIds.length
    : 0;

  // members: prefer members (full objects) else fallback to memberIds length
  const membersCount = Array.isArray(event.members)
    ? event.members.length
    : Array.isArray(event.memberIds)
      ? event.memberIds.length
      : 0;
  return (
    <article
      className={`${styles.card} ${isSketch ? styles.sketch : ""}`}
      onClick={() => onClick?.()}
    >
      {/* HEADER */}
      <div className={`${styles.cardHeader} ${isSketch ? styles.sketch : ""}`}>
        {/* placeholder icon kept top-left */}
        <div className={styles.headerTopLeftIcon}>
          <div className={styles.placeholderIconContainer}>
            {event.isPublished ? (
              <TbCalendarEvent color="currentColor" className={styles.placeholderIcon} />
            ) : (
              <TbEdit color="currentColor" className={styles.placeholderIcon} />
            )}
          </div>
        </div>

        {hasValidImage ? (
          <img
            className={styles.eventImage}
            src={imageUrl}
            alt={event.name ?? "Evento"}
          />
        ) : (
          <div className={styles.placeholderImageContainer}>
            <img
              className={styles.eventImagePlaceholder}
              src={images.event_images.logo.santaavalia_event_vector_icon}
              alt={"PLaceholderEvento"}
            />
          </div>
        )}

        {/* date badge bottom-right */}
        <div className={styles.dateBadgeContainer} aria-hidden>
          {startDayMonth ? (
            <div className={styles.dateBadge}>
              <div className={styles.dateDay}>{startDayMonth.day}</div>
              <div className={styles.dateMonth}>{startDayMonth.month}</div>
            </div>
          ) : (
            <div className={styles.dateBadgePlaceholder} title="Escolha a data">
              —
            </div>
          )}
        </div>

        {/* options button */}
        <div className={styles.actionsGroup}>
          <EventCardDropdown
            event={event}
            currentUser={currentUser}
            onAction={(a) => console.log("action", a)}
          />
        </div>
      </div>

      {/* BODY */}
      <div className={styles.cardInfo}>
        {/* Título do evento (moved from header) */}
        <h3 className={styles.cardNameTitle} title={event.name ?? undefined}>
          {event.name}
        </h3>

        <div className={styles.infoBlock}>
          {/* Local */}
          <div className={styles.infoRow}>
            <FaLocationDot size={16} color="#999" />
            <span>{locationLabel}</span>
          </div>

          {/* Datas (secondary, kept as text row) */}
          <div className={styles.infoRow}>
            <FaClock size={16} color="#999" />
            {dateRange ? (
              <span>{dateRange}</span>
            ) : (
              <span>Escolha as datas</span>
            )}
          </div>
        </div>

        {/* Projetos + Membros */}
        <div className={styles.statsContainer}>
          <div className={styles.statItem}>
            <FaFolderOpen size={18} color="#939393" />
            <span>
              {projectCount} projeto{projectCount !== 1 ? "s" : ""}
            </span>
          </div>
          <div className={styles.statDot} />
          <div className={styles.statItem}>
            <FaUsers size={18} color="#939393" />
            <span>
              {membersCount} membro{membersCount !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default DefaultEventGridCard;
