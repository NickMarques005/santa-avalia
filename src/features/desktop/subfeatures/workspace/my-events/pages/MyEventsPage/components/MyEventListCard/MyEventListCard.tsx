import React from "react";
import clsx from "clsx";
import styles from "./MyEventListCard.module.scss";
import { MyEventListCardProps } from "./types";
import type { EventImage } from "@/shared/types/features/event/event.structure.types";
import images from "@/shared/utils/ui/images/images";
import MyEventCardDropdown from "../MyEventCardDropdown";
import {
  LuCalendarDays,
  LuFolderOpen,
  LuUsers,
  LuPencil,
} from "react-icons/lu";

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

const formatStartDate = (start?: string | null): string | null => {
  if (!start) return null;
  try {
    const d = new Date(start);
    if (Number.isNaN(d.getTime())) return null;
    return d.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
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
    const month =
      monthRaw.charAt(0).toUpperCase() + monthRaw.slice(1).toLowerCase();
    return { day, month };
  } catch {
    return null;
  }
};

const MyEventListCard: React.FC<MyEventListCardProps> = ({
  event,
  currentUser,
  onClick,
  itemHeight,
}) => {
  const imageUrl = getImageUrl(event.image);
  const hasValidImage = typeof imageUrl === "string" && imageUrl.trim() !== "";
  const isSketch = !event.isPublished;
  const startDate = event.period?.startDate ?? null;
  const formattedDate = formatStartDate(startDate);
  const startDayMonth = getStartDayAndMonth(startDate);

  const projectCount = Array.isArray(event.projectIds)
    ? event.projectIds.length
    : 0;
  const membersCount = Array.isArray(event.members)
    ? event.members.length
    : Array.isArray(event.memberIds)
      ? event.memberIds.length
      : 0;

  return (
    <article
      onClick={() => onClick?.()}
      className={clsx(styles.card, isSketch && styles.sketch)}
      style={itemHeight ? { height: `${itemHeight}px` } : undefined}
    >
      <div
        className={clsx(
          styles.imageSection,
          isSketch && styles.sketchImageSection,
        )}
      >
        {hasValidImage ? (
          <img
            className={styles.eventImage}
            src={imageUrl}
            alt={event.name ?? "Evento"}
          />
        ) : (
          <div className={styles.placeholderImageContainer} aria-hidden>
            <img
              className={styles.eventImagePlaceholder}
              src={images.event_images.logo.santaavalia_event_vector_icon}
              alt="placeholder evento"
            />
          </div>
        )}

        {isSketch && (
          <div className={styles.sketchBadge}>
            <LuPencil size={10} />
            Rascunho
          </div>
        )}

        <div className={styles.dateBadgeContainer} aria-hidden>
          {startDayMonth ? (
            <div className={styles.dateBadge}>
              <span className={styles.dateDay}>{startDayMonth.day}</span>
              <span className={styles.dateMonth}>{startDayMonth.month}</span>
            </div>
          ) : (
            <div className={styles.dateBadgePlaceholder}>—</div>
          )}
        </div>
      </div>

      <div className={styles.cardContent}>
        <div className={styles.titleRow}>
          <h3 className={styles.nameTitle} title={event.name ?? undefined}>
            {event.name}
          </h3>

          <div
            className={styles.actionsGroup}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.actionIcon}
              onClick={(e) => {
                e.stopPropagation();
                onClick?.();
              }}
              aria-label={event.isPublished ? "Ver evento" : "Editar rascunho"}
              title={event.isPublished ? "Ver evento" : "Editar rascunho"}
            >
              {event.isPublished ? (
                <LuCalendarDays size={18} color="currentColor" />
              ) : (
                <LuPencil size={18} color="currentColor" />
              )}
            </button>
            <div
              className={styles.actionIcon}
              onClick={(e) => e.stopPropagation()}
            >
              <MyEventCardDropdown
                event={event}
                currentUser={currentUser}
                onAction={(a) => console.log("action", a)}
                theme={"light"}
              />
            </div>
          </div>
        </div>

        <div className={styles.infoRow}>
          <LuCalendarDays size={14} color="#aaa" />
          <span>{formattedDate ?? "Sem data definida"}</span>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <LuFolderOpen size={13} color="#aaa" />
            <span>
              {projectCount} projeto{projectCount !== 1 ? "s" : ""}
            </span>
          </div>
          <div className={styles.statDot} aria-hidden />
          <div className={styles.statItem}>
            <LuUsers size={13} color="#aaa" />
            <span>
              {membersCount} membro{membersCount !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default MyEventListCard;
