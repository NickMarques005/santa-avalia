import React from "react";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import styles from "./MyEventListCard.module.scss";
import { MyEventListCardProps } from "./types";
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
    let monthRaw = d.toLocaleString("pt-BR", { month: "short" }); // "jun."
    monthRaw = monthRaw.replace(".", "");
    const month = monthRaw.charAt(0).toUpperCase() + monthRaw.slice(1).toLowerCase(); // "Jun"
    return { day, month };
  } catch {
    return null;
  }
};

const MyEventListCard: React.FC<MyEventListCardProps> = ({ event, currentUser, onClick, itemHeight }) => {
  const { isMobileLargeDown } = useResponsive();
  const imageUrl = getImageUrl(event.image);
  const hasValidImage = typeof imageUrl === "string" && imageUrl.trim() !== "";

  const startDate = event.period?.startDate ?? null;
  const endDate = event.period?.endDate ?? null;
  const dateDisplay =
    startDate && endDate
      ? `${new Date(startDate).toLocaleDateString()} — ${new Date(endDate).toLocaleDateString()}`
      : startDate
      ? new Date(startDate).toLocaleDateString()
      : "Escolha as datas";

  const startDayMonth = getStartDayAndMonth(startDate ?? undefined);
  const locationLabel = getLocationLabel(event.location);

  const membersCount = Array.isArray(event.members) ? event.members.length : Array.isArray(event.memberIds) ? event.memberIds.length : 0;
  const projectCount = Array.isArray(event.projectIds) ? event.projectIds.length : 0;

  return (
    <article
      onClick={() => onClick?.()}
      className={`${styles.cardHorizontal} ${!event.isPublished ? styles.draft : ""}`}
      style={itemHeight ? { height: `${itemHeight}px` } : undefined}
    >
      {/* Imagem / área visual */}
      <div className={styles.cardImageSection}>
        <div className={styles.headerTopLeftIcon}>
          <div className={styles.placeholderIconContainer}>
            <BaseIcon
              name={event.isPublished ? "FaCalendar" : "FaPenToSquare"}
              size={isMobileLargeDown ? 18 : 20}
              color={event.isPublished ? "#fff" : "#feecec"}
            />
          </div>
        </div>

        {hasValidImage ? (
          <>
            <img className={styles.eventImage} src={imageUrl} alt={event.name ?? "Evento"} />
            <div className={styles.imageOverlay} />
          </>
        ) : (
          <div className={styles.placeholderImageContainer} aria-hidden>
            <img
              className={styles.eventImagePlaceholder}
              src={images.event_images.logo.santaavalia_event_vector_icon}
              alt="placeholder evento"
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
            <div className={styles.dateBadgePlaceholder}>—</div>
          )}
        </div>

        {/* actions (top-right) */}
        <div className={styles.actionsGroup}>
          <MyEventCardDropdown event={event} currentUser={currentUser} onAction={(a) => console.log('action', a)} />
        </div>
      </div>

      {/* Conteúdo */}
      <div className={styles.cardContent}>
        <div className={styles.header}>
          <div className={styles.headerInfo}>
            <h3 className={styles.nameTitle} title={event.name}>{event.name}</h3>
          </div>
          <div className={styles.headerRightIcon}>
            <BaseIcon name="FaEllipsisVertical" hasHover size={18} color="#555" />
          </div>
        </div>

        {/* infoBlock horizontal com dot */}
        <div className={styles.infoBlockHorizontal}>
          <div className={styles.infoItem}>
            <BaseIcon name="FaCalendarDays" size={16} color="#999" />
            <span className={styles.infoText}>{dateDisplay}</span>
          </div>

          <div className={styles.infoDot} />

          <div className={styles.infoItem}>
            <BaseIcon name="FaLocationDot" size={16} color="#999" />
            <span className={styles.infoText}>{locationLabel}</span>
          </div>
        </div>

        <div className={styles.statsContainer}>
          <div className={styles.statItem}>
            <BaseIcon name="FaUsers" size={16} color="#939393" />
            <span>
              {membersCount} membro{membersCount !== 1 ? "s" : ""}
            </span>
          </div>

          <span className={styles.statsDot} />

          <div className={styles.statItem}>
            <BaseIcon name="FaFolder" size={16} color="#939393" />
            <span>
              {projectCount} projeto{projectCount !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default MyEventListCard;