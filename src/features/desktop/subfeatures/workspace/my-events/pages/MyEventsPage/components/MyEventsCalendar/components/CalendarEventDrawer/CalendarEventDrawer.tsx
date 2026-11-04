import {
  LuArrowRight,
  LuClock,
  LuMapPin,
  LuTimer,
  LuRadio,
} from "react-icons/lu";
import DefaultDrawer from "@/shared/components/overlay/drawer/DefaultDrawer";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink/ButtonLink";
import {
  getEventEditPath,
  getEventViewPath,
  getEventLivePath,
} from "@/shared/constants/paths/app/event/eventPaths";
import {
  DRAFT_COLOR,
  getEventColor,
} from "../../../../constants/eventColor.constants";
import styles from "./CalendarEventDrawer.module.scss";
import { CalendarEventDrawerProps } from "./types";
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

const CalendarEventDrawer = ({
  event,
  open,
  onClose,
}: CalendarEventDrawerProps) => {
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
              <BiCalendarStar size={40} color="#fff" />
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
            {dateLabel && (
              <div className={styles.infoRow}>
                <LuClock size={14} className={styles.infoIcon} />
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
                <LuTimer size={14} className={styles.infoIcon} />
                <span className={styles.infoText}>
                  {durationLabel} no total
                </span>
              </div>
            )}

            {locationName && (
              <div className={styles.infoRow}>
                <LuMapPin size={14} className={styles.infoIcon} />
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
      </div>
    </DefaultDrawer>
  );
};

export default CalendarEventDrawer;
