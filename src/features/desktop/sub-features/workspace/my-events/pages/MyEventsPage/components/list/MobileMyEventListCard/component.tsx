import React from "react";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { formatFullDateTime, formatHourFromISOString } from "@/shared/utils/date/formatDate";
import { MobileMyEventListCardProps } from "./types";
import styles from "./MobileMyEventListCard.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import type { EventImage, EventLocation } from "@/shared/types/features/event/event.structure.types";
import images from "@/shared/utils/ui/images/images";
import MyEventCardDropdown from "../../dropdown/MyEventCardDropdown";

function getImageUrl(image?: string | EventImage | null): string | undefined {
  if (!image) return undefined;
  if (typeof image === "string") return image;
  if ((image as EventImage).url && typeof (image as EventImage).url === "string") {
    return (image as EventImage).url;
  }
  return undefined;
}

function getLocationLabel(location?: string | EventLocation | null): string {
  if (!location) return "Escolha um local";
  if (typeof location === "string" && location.trim() !== "") return location;
  if (typeof location === "object") {
    if ((location as EventLocation).name) return (location as EventLocation).name!;
    if ((location as EventLocation).address) return (location as EventLocation).address!;
  }
  return "Escolha um local";
}

const getStartDayAndMonth = (start?: string | null) => {
  if (!start) return null;
  try {
    const d = new Date(start);
    if (Number.isNaN(d.getTime())) return null;
    const day = d.getDate();
    let monthRaw = d.toLocaleString("pt-BR", { month: "short" });
    monthRaw = monthRaw.replace(".", "");
    const month = monthRaw.charAt(0).toUpperCase() + monthRaw.slice(1).toLowerCase();
    return { day, month };
  } catch {
    return null;
  }
};

const MobileMyEventListCard: React.FC<MobileMyEventListCardProps> = ({ event, currentUser, onClick }) => {
  const { isMobileDown } = useResponsive();
  const imageUrl = getImageUrl(event.image);
  const hasValidImage = typeof imageUrl === "string" && imageUrl.trim() !== "";
  const projectsCount = Array.isArray(event.projectIds) ? event.projectIds.length : 0;
  const membersCount = Array.isArray(event.memberIds) ? event.memberIds.length : (Array.isArray(event.members) ? event.members.length : 0);

  const startIso = event.period?.startDate ?? null;
  const displayFullDate = startIso ? formatFullDateTime(startIso) : null;
  const displayHour = startIso ? formatHourFromISOString(startIso) : null;
  const startDayMonth = getStartDayAndMonth(startIso ?? undefined);

  const locationLabel = getLocationLabel(event.location);

  return (
    <article className={styles.card} onClick={() => onClick?.()}>
      {/* Imagem / Placeholder */}
      <div className={styles.imageWrapper}>
        {/* placeholder icon top-left */}
        <div className={styles.headerTopLeftIcon}>
          <div className={styles.placeholderIconContainer}>
            <BaseIcon
              name={event.isPublished ? "FaCalendar" : "FaPenToSquare"}
              size={isMobileDown ? 24 : 28}
              color={event.isPublished ? "#fff" : "#feecec"}
            />
          </div>
        </div>

        {hasValidImage ? (
          <div className={styles.placeholderImageContainer}>
            <img src={imageUrl} alt={event.name ?? "Evento"} className={styles.image} />
            <div className={styles.imageOverlay} />
          </div>
        ) : (
          <div className={styles.placeholderImageContainer}>
            <img
              className={styles.eventImagePlaceholder}
              src={images.event_images.logo.santaavalia_event_vector_icon}
              alt="placeholder evento"
            />
          </div>
        )}

        {/* date badge bottom-right */}
        <div className={styles.dateBadgeContainer}>
          {startDayMonth ? (
            <div className={styles.dateBadge}>
              <div className={styles.dateDay}>{startDayMonth.day}</div>
              <div className={styles.dateMonth}>{startDayMonth.month}</div>
            </div>
          ) : (
            <div className={styles.dateBadgePlaceholder}>—</div>
          )}
        </div>
      </div>

      {/* Conteúdo */}
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.headerInfo}>
            <h3 className={styles.title}>{event.name}</h3>
          </div>
          <MyEventCardDropdown event={event} currentUser={currentUser} onAction={(a) => console.log('action', a)} />
        </div>

        {/* Localização */}
        <div className={styles.locationContainer}>
          <BaseIcon name="FaLocationDot" size={13} color="#888" />
          <span className={styles.location}>{locationLabel}</span>
        </div>

        {/* Estatísticas */}
        <div className={styles.infoRow}>
          <div className={styles.infoBlock}>
            <BaseIcon name="FaUsers" size={14} color="#939393" />
            <span className={styles.infoText}>
              {membersCount} membro{membersCount !== 1 ? "s" : ""}
            </span>
          </div>

          <div className={styles.infoBlock}>
            <BaseIcon name="FaFolder" size={14} color="#939393" />
            <span className={styles.infoText}>
              {projectsCount} projeto{projectsCount !== 1 ? "s" : ""}
            </span>
          </div>

          <div className={styles.eventDate}>
            <span className={styles.date}>{displayFullDate ?? "—"}</span>
            <span className={styles.time}>{displayHour ?? ""}</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default MobileMyEventListCard;