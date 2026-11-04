import {
  LuClock,
  LuMapPin,
  LuTimer,
  LuArrowRight,
  LuRadio,
} from "react-icons/lu";
import {
  getEventEditPath,
  getEventViewPath,
  getEventLivePath,
} from "@/shared/constants/paths/app/event/eventPaths";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink/ButtonLink";
import styles from "./CalendarEventCard.module.scss";
import { CalendarEventCardProps } from "./types";
import {
  DRAFT_COLOR,
  getEventColor,
} from "../../../../constants/eventColor.constants";
import { getPeriodDisplayData } from "@/features/events/helpers/appEventDisplay";
import { BiCalendarStar } from "react-icons/bi";

const STATUS_LABELS: Partial<Record<string, string>> = {
  draft: "Rascunho",
  upcoming: "Em breve",
  in_progress: "Em andamento",
  closed: "Encerrado",
  completed: "Concluído",
  cancelled: "Cancelado",
};

const CalendarEventCard = ({ event }: CalendarEventCardProps) => {
  const {
    id,
    name,
    status,
    isPublished,
    period,
    locationName,
    imageUrl,
  } = event;

  const isDraft = !isPublished;
  const isLive = status === "in_progress";
  const hasImage = !!imageUrl?.trim();
  const color = isDraft ? DRAFT_COLOR : getEventColor(id);

  const { dateLabel, slotLines, durationLabel } = getPeriodDisplayData(period);

  return (
    <div className={styles.card}>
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
            <BiCalendarStar
              size={42}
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

      <div className={styles.body}>
        {dateLabel && (
          <div className={styles.infoRow}>
            <LuClock size={13} className={styles.infoIcon} />
            <span className={styles.infoText}>{dateLabel}</span>
          </div>
        )}

        {slotLines.length > 0 && (
          <div className={styles.slotsList}>
            {slotLines.map((slot) => (
              <span key={slot.slotId} className={styles.slotLine}>
                {slot.title && `${slot.title}: `}
                {slot.recurrenceLabel} {slot.timeRangeText}
              </span>
            ))}
          </div>
        )}

        {durationLabel && (
          <div className={styles.infoRow}>
            <LuTimer size={13} className={styles.infoIcon} />
            <span className={styles.infoText}>{durationLabel} no total</span>
          </div>
        )}

        {locationName && (
          <div className={styles.infoRow}>
            <LuMapPin size={13} className={styles.infoIcon} />
            <span className={styles.infoText}>{locationName}</span>
          </div>
        )}
      </div>

      {id && (
        <div className={styles.footer}>
          {isLive ? (
            <ButtonLink
              to={getEventLivePath(id)}
              variant="outline"
              scheme="danger"
              size="xs"
              leftIcon={LuRadio}
            >
              Ao vivo
            </ButtonLink>
          ) : (
            <ButtonLink
              to={getEventViewPath(id)}
              variant="outline"
              scheme="neutral"
              size="xs"
            >
              Ver
            </ButtonLink>
          )}
          <ButtonLink
            to={getEventEditPath(id)}
            variant="glass"
            scheme="primary"
            size="xs"
          >
            Gerenciar <LuArrowRight size={14} />
          </ButtonLink>
        </div>
      )}
    </div>
  );
};

export default CalendarEventCard;