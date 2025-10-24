import React from "react";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./MyEventGridCard.module.scss";
import { MyEventGridCardProps } from "./types";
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
    let monthRaw = d.toLocaleString("pt-BR", { month: "short" });
    monthRaw = monthRaw.replace(".", "");
    const month = monthRaw.charAt(0).toUpperCase() + monthRaw.slice(1).toLowerCase();
    return { day, month };
  } catch {
    return null;
  }
};

const MyEventGridCard: React.FC<MyEventGridCardProps> = ({ event, currentUser, onClick }) => {
  const imageUrl = getImageUrl(event.image);
  const hasValidImage = !!imageUrl;
  const isSketch = !(event.isPublished);

  const startDate = event.period?.startDate ?? null;
  const endDate = event.period?.endDate ?? null;
  const dateRange = formatDateRange(startDate ?? undefined, endDate ?? undefined);
  const startDayMonth = getStartDayAndMonth(startDate ?? undefined);

  let locationLabel = "Escolha um local";
  if (event.location) {
    if (typeof event.location === "string") locationLabel = event.location;
    else if ((event.location as EventLocation).name) locationLabel = (event.location as EventLocation).name!;
    else if ((event.location as EventLocation).address) locationLabel = (event.location as EventLocation).address!;
  }

  const projectCount = Array.isArray(event.projectIds) ? event.projectIds.length : 0;

  const membersCount = Array.isArray(event.members)
    ? event.members.length
    : Array.isArray(event.memberIds)
      ? event.memberIds.length
      : 0;

  return (
    <article
      className={`${styles.card} ${isSketch ? styles.sketch : ""}`}
      onClick={() => onClick?.()}>
      <div className={`${styles.cardHeader} ${isSketch ? styles.sketch : ""}`}>
        {hasValidImage ? (
          <img className={styles.eventImage} src={imageUrl} alt={event.name ?? "Evento"} />
        ) : (
          <div className={styles.placeholderImageContainer}>
            <img className={styles.eventImagePlaceholder} src={images.event_images.logo.santaavalia_event_vector_icon} alt={"PlaceholderEvento"} />
          </div>
        )}

        <div className={clsx(styles.actionsGroup, hasValidImage && styles.overlayContainer)} onClick={(e) => e.stopPropagation()}>
          <div
            onClick={(e) => {
              e.stopPropagation();
              onClick?.();
            }}
            aria-label={event.isPublished ? "Ver evento" : "Editar rascunho"}
            title={event.isPublished ? "Ver evento" : "Editar rascunho"}
            className={clsx(styles.placeholderIconContainer, hasValidImage && styles.overlayAction)}
          >
            <BaseIcon
              name={event.isPublished ? "FaCalendar" : "FaPenToSquare"}
              size={18}
              color={event.isPublished ? "#fff" : "#feecec"}
            />
          </div>

          <div className={clsx(styles.placeholderActionContainer, hasValidImage && styles.overlayAction)}>
            <MyEventCardDropdown event={event} currentUser={currentUser} onAction={(a) => console.log('action', a)} />
          </div>
        </div>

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
      </div>

      <div className={styles.cardInfo}>
        <h3 className={styles.cardNameTitle} title={event.name ?? undefined}>
          {event.name}
        </h3>

        <div className={styles.infoBlock}>
          <div className={styles.infoRow}>
            <BaseIcon name="LuMapPin" size={18} color="#888" />
            <span>{locationLabel}</span>
          </div>

          <div className={styles.infoRow}>
            <BaseIcon name="LuClock" size={18} color="#888" />
            {dateRange ? <span>{dateRange}</span> : <span>Escolha as datas</span>}
          </div>
        </div>

        <div className={styles.statsContainer}>
          <div className={styles.statItem}>
            <BaseIcon name="FaFolderOpen" size={16} color="#999" />
            <span className={styles.statText}>
              {projectCount} projeto{projectCount !== 1 ? "s" : ""}
            </span>
          </div>

          <div className={styles.statDot} aria-hidden />

          <div className={styles.statItem}>
            <BaseIcon name="FaUsers" size={16} color="#999" />
            <span className={styles.statText}>
              {membersCount} membro{membersCount !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default MyEventGridCard;
