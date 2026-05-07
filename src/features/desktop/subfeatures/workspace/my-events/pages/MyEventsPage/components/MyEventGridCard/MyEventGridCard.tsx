import React from "react";
import clsx from "clsx";
import styles from "./MyEventGridCard.module.scss";
import { MyEventGridCardProps } from "./types";
import type { EventImage } from "@/shared/types/features/event/event.structure.types";
import images from "@/shared/utils/ui/images/images";
import MyEventCardDropdown from "../MyEventCardDropdown";
import { LuCalendarDays, LuFolderOpen, LuUsers, LuPencil } from "react-icons/lu";

function getImageUrl(image?: string | EventImage | null): string | undefined {
  if (!image) return undefined;
  if (typeof image === "string") return image;
  if ((image as EventImage).url && typeof (image as EventImage).url === "string") {
    return (image as EventImage).url;
  }
  return undefined;
}

const formatStartDate = (start?: string | null): string | null => {
  if (!start) return null;
  try {
    const d = new Date(start);
    if (Number.isNaN(d.getTime())) return null;
    return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
  } catch {
    return null;
  }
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
  const isSketch = !event.isPublished;
  const startDate = event.period?.startDate ?? null;
  const formattedDate = formatStartDate(startDate);
  const startDayMonth = getStartDayAndMonth(startDate);

  const projectCount = Array.isArray(event.projectIds) ? event.projectIds.length : 0;
  const membersCount = Array.isArray(event.members)
    ? event.members.length
    : Array.isArray(event.memberIds)
      ? event.memberIds.length
      : 0;

  return (
    <article
      className={clsx(styles.card, isSketch && styles.sketch)}
      onClick={() => onClick?.()}
    >
      <div className={clsx(styles.cardHeader, isSketch && styles.sketchHeader)}>
        {hasValidImage ? (
          <img className={styles.eventImage} src={imageUrl} alt={event.name ?? "Evento"} />
        ) : (
          <div className={styles.placeholderImageContainer}>
            <img
              className={styles.eventImagePlaceholder}
              src={images.event_images.logo.santaavalia_event_vector_icon}
              alt="PlaceholderEvento"
            />
          </div>
        )}

        {isSketch && (
          <div className={styles.sketchBadge}>
            <LuPencil size={10} />
            Rascunho
          </div>
        )}

        <div
          className={clsx(styles.actionsGroup, hasValidImage && styles.overlayContainer)}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            onClick={(e) => { e.stopPropagation(); onClick?.(); }}
            aria-label={event.isPublished ? "Ver evento" : "Editar rascunho"}
            title={event.isPublished ? "Ver evento" : "Editar rascunho"}
            className={clsx(styles.actionIcon, hasValidImage && styles.overlayAction)}
          >
            {event.isPublished ? (
              <LuCalendarDays size={18} color="currentColor" />
            ) : (
              <LuPencil size={18} color="currentColor" />
            )}
          </div>

          <div className={clsx(styles.actionIcon, hasValidImage && styles.overlayAction)}>
            <MyEventCardDropdown
              event={event}
              currentUser={currentUser}
              onAction={(a) => console.log("action", a)}
            />
          </div>
        </div>

        <div className={styles.dateBadgeContainer} aria-hidden>
          {startDayMonth ? (
            <div className={styles.dateBadge}>
              <span className={styles.dateDay}>{startDayMonth.day}</span>
              <span className={styles.dateMonth}>{startDayMonth.month}</span>
            </div>
          ) : (
            <div className={styles.dateBadgePlaceholder} title="Escolha a data">—</div>
          )}
        </div>
      </div>

      <div className={styles.cardInfo}>
        <h3 className={styles.cardNameTitle} title={event.name ?? undefined}>
          {event.name}
        </h3>

        <div className={styles.infoRow}>
          <LuCalendarDays size={16} color="#aaa" />
          <span>{formattedDate ?? "Sem data definida"}</span>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <LuFolderOpen size={14} color="#aaa" />
            <span>{projectCount} projeto{projectCount !== 1 ? "s" : ""}</span>
          </div>
          <div className={styles.statDot} aria-hidden />
          <div className={styles.statItem}>
            <LuUsers size={14} color="#aaa" />
            <span>{membersCount} membro{membersCount !== 1 ? "s" : ""}</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default MyEventGridCard;