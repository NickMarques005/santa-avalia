import {
  LuArrowRight,
  LuCalendar,
  LuClock,
  LuMapPin,
  LuUsers,
} from "react-icons/lu";
import { Link } from "react-router-dom";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import DefaultDrawer from "@/shared/components/overlay/drawer/DefaultDrawer";
import { getEventEditPath } from "@/shared/constants/paths/app/event/eventPaths";
import { formatHourFromISOString } from "@/shared/utils/date/formatDate";
import { DRAFT_COLOR, getEventColor } from "../../../../constants/eventColor.constants";
import styles from "./CalendarEventDrawer.module.scss";
import { CalendarEventDrawerProps } from "./types";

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

const CalendarEventDrawer = ({ event, open, onClose }: CalendarEventDrawerProps) => {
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
    <DefaultDrawer
      open={open}
      onClose={onClose}
      side="bottom"
      rounded
      variant="light"
      roundedSize="1rem"
      ariaLabel={`Detalhes do evento ${name}`}
    >
      <div className={styles.drawer}>
        <div className={styles.media}>
          {hasImage ? (
            <img className={styles.mediaImage} src={imageUrl!} alt={name} />
          ) : (
            <div
              className={styles.mediaGradient}
              style={
                {
                  "--gradient-from": color.gradientFrom,
                  "--gradient-to": color.gradientTo,
                } as React.CSSProperties
              }
            >
              <LuCalendar size={40} color="#fff" />
            </div>
          )}
        </div>

        <div className={styles.content}>
          <div className={styles.contentHeader}>
            <span className={styles.statusBadge}>
              {STATUS_LABELS[status] ?? status}
            </span>
            <h3 className={styles.eventName}>{name}</h3>
          </div>

          <div className={styles.body}>
            {(dateLabel || timeLabel) && (
              <div className={styles.infoRow}>
                <LuClock size={14} className={styles.infoIcon} />
                <span className={styles.infoText}>
                  {dateLabel}
                  {timeLabel && <> &middot; {timeLabel}</>}
                </span>
              </div>
            )}

            {locationName && (
              <div className={styles.infoRow}>
                <LuMapPin size={14} className={styles.infoIcon} />
                <span className={styles.infoText}>{locationName}</span>
              </div>
            )}

            {hasMemberAvatars ? (
              <AvatarGroup
                size={26}
                members={memberAvatars!.map((m) => ({
                  id: m.id,
                  name: m.name,
                  avatar: m.avatar ?? undefined,
                }))}
                maxVisible={5}
                label={
                  memberCount
                    ? `${memberCount} membro${memberCount !== 1 ? "s" : ""}`
                    : undefined
                }
                style={{ marginTop: 2 }}
              />
            ) : typeof memberCount === "number" && memberCount > 0 ? (
              <div className={styles.infoRow}>
                <LuUsers size={14} className={styles.infoIcon} />
                <span className={styles.infoText}>
                  {memberCount} membro{memberCount !== 1 ? "s" : ""}
                </span>
              </div>
            ) : null}
          </div>

          {slug && (
            <Link
              to={getEventEditPath(slug)}
              className={styles.footer}
              onClick={(e) => e.stopPropagation()}
            >
              <span>Gerenciar evento</span>
              <LuArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>
    </DefaultDrawer>
  );
};

export default CalendarEventDrawer;