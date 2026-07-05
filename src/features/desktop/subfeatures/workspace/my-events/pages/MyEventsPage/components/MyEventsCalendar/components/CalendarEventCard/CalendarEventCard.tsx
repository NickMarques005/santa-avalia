import {
  LuArrowRight,
  LuCalendar,
  LuClock,
  LuMapPin,
  LuUsers,
} from "react-icons/lu";
import { Link } from "react-router-dom";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { getEventEditPath } from "@/shared/constants/paths/app/event/eventPaths";
import { formatHourFromISOString } from "@/shared/utils/date/formatDate";
import styles from "./CalendarEventCard.module.scss";
import { CalendarEventCardProps } from "./types";
import {
  DRAFT_COLOR,
  getEventColor,
} from "../../../../constants/eventColor.constants";

const STATUS_LABELS: Partial<Record<string, string>> = {
  draft: "Rascunho",
  upcoming: "Em breve",
  in_progress: "Em andamento",
  completed: "Concluído",
  cancelled: "Cancelado",
};

function formatEventDate(iso?: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

const CalendarEventCard = ({ event }: CalendarEventCardProps) => {
  const {
    id,
    name,
    slug,
    status,
    isPublished,
    startDate,
    endDate,
    locationName,
    imageUrl,
    memberAvatars,
    memberCount,
  } = event;

  const isDraft = !isPublished;
  const hasImage = !!imageUrl?.trim();
  const hasMemberAvatars = !!memberAvatars?.length;
  const color = isDraft ? DRAFT_COLOR : getEventColor(id);

  const dateLabel = startDate ? formatEventDate(startDate) : null;
  const startTime = startDate ? formatHourFromISOString(startDate) : null;
  const endTime = endDate ? formatHourFromISOString(endDate) : null;
  const timeLabel = startTime
    ? endTime && endTime !== startTime
      ? `${startTime} – ${endTime}`
      : startTime
    : null;

  return (
    <div className={styles.card}>
      {/* Header com imagem de capa ou gradiente */}
      <div className={styles.header}>
        {hasImage ? (
          <img className={styles.headerImage} src={imageUrl!} alt={name} />
        ) : (
          <div
            className={styles.headerGradient}
            style={
              {
                "--gradient-from": color.gradientFrom,
                "--gradient-to": color.gradientTo,
              } as React.CSSProperties
            }
          >
            <LuCalendar
              size={36}
              color={"#fff"}
              className={styles.headerIcon}
            />
          </div>
        )}

        <div className={styles.headerOverlay}>
          <span className={styles.statusBadge}>
            {STATUS_LABELS[status] ?? status}
          </span>
          <h3 className={styles.eventName}>{name}</h3>
        </div>
      </div>

      {/* Info */}
      <div className={styles.body}>
        {(dateLabel || timeLabel) && (
          <div className={styles.infoRow}>
            <LuClock size={13} className={styles.infoIcon} />
            <span className={styles.infoText}>
              {dateLabel}
              {timeLabel && <> &middot; {timeLabel}</>}
            </span>
          </div>
        )}

        {locationName && (
          <div className={styles.infoRow}>
            <LuMapPin size={13} className={styles.infoIcon} />
            <span className={styles.infoText}>{locationName}</span>
          </div>
        )}

        {hasMemberAvatars ? (
          <AvatarGroup
            size={24}
            members={memberAvatars!.map((m) => ({
              id: m.id,
              name: m.name,
              avatar: m.avatar ?? undefined,
            }))}
            maxVisible={4}
            label={
              memberCount
                ? `${memberCount} membro${memberCount !== 1 ? "s" : ""}`
                : undefined
            }
            style={{ marginTop: 2 }}
          />
        ) : typeof memberCount === "number" && memberCount > 0 ? (
          <div className={styles.infoRow}>
            <LuUsers size={13} className={styles.infoIcon} />
            <span className={styles.infoText}>
              {memberCount} membro{memberCount !== 1 ? "s" : ""}
            </span>
          </div>
        ) : null}
      </div>

      {/* Footer — link de ação */}
      {slug && (
        <Link
          to={getEventEditPath(slug)}
          className={styles.footer}
          onClick={(e) => e.stopPropagation()}
        >
          <span>Gerenciar evento</span>
          <LuArrowRight size={13} />
        </Link>
      )}
    </div>
  );
};

export default CalendarEventCard;
