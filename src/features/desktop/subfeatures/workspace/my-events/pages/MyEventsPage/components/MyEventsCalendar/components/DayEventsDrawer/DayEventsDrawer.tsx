import { useRef } from "react";
import {
  LuClock,
  LuX,
  LuArrowRight,
  LuRadio,
} from "react-icons/lu";
import DefaultDrawer from "@/shared/components/overlay/drawer/DefaultDrawer";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink/ButtonLink";
import { CalendarEventItem } from "@/features/events/types/event.item.types";
import {
  getEventEditPath,
  getEventViewPath,
  getEventLivePath,
} from "@/shared/constants/paths/app/event/eventPaths";
import {
  DRAFT_COLOR,
  getEventColor,
} from "../../../../constants/eventColor.constants";
import { getPeriodDisplayData } from "@/features/events/helpers/appEventDisplay";
import styles from "./DayEventsDrawer.module.scss";
import { DayEventsDrawerProps } from "./types";
import { RiEditFill } from "react-icons/ri";
import { BiCalendarStar } from "react-icons/bi";

const WEEKDAY_FULL_NAMES = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
];

const MONTHS_FULL_PT = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

function formatDrawerTitle(date: Date): string {
  return `${WEEKDAY_FULL_NAMES[date.getDay()]}, ${date.getDate()} de ${MONTHS_FULL_PT[date.getMonth()]}`;
}

const EventRow = ({ event }: { event: CalendarEventItem }) => {
  const isDraft = !event.isPublished;
  const isLive = event.status === "in_progress";
  const color = isDraft ? DRAFT_COLOR : getEventColor(event.id);
  const hasImage = !!event.imageUrl?.trim();
  const { dateLabel, durationLabel } = getPeriodDisplayData(event.period);
  const slug = event.slug;

  // Meta sempre em uma única linha fixa: combina data+duração e local num
  // só texto truncado, em vez de dois <span> que podem quebrar linha entre
  // si. O slot da linha existe sempre, mesmo vazio, para não deslocar o
  // resto do card quando um evento não tem local.
  const metaParts = [
    dateLabel && durationLabel ? `${dateLabel} · ${durationLabel}` : dateLabel,
    event.locationName,
  ].filter(Boolean);

  return (
    <div className={styles.eventRow}>
      <span
        className={styles.eventRowAccent}
        style={{ backgroundColor: color.border }}
      />

      <div className={styles.eventRowMain}>
        <div
          className={styles.eventRowMedia}
          style={
            {
              "--gradient-from": color.gradientFrom,
              "--gradient-to": color.gradientTo,
            } as React.CSSProperties
          }
        >
          {hasImage ? (
            <img
              className={styles.eventRowImage}
              src={event.imageUrl!}
              alt={event.name}
            />
          ) : (
            <BiCalendarStar size={18} color="#fff" />
          )}
        </div>

        <div className={styles.eventRowBody}>
          <span className={styles.eventRowTitle}>{event.name}</span>

          {isDraft && (
            <span className={styles.badgeSlot}>
              <span className={styles.draftBadge}>
                <RiEditFill size={13} />
                Rascunho
              </span>
            </span>
          )}

          <span className={styles.eventRowMetaLine}>
            {metaParts.length > 0 && (
              <>
                <LuClock size={12} className={styles.eventRowMetaIcon} />
                {metaParts.join(" · ")}
              </>
            )}
          </span>
        </div>
      </div>

      {slug && (
        <div className={styles.eventRowActions}>
          {isLive ? (
            <ButtonLink
              to={getEventLivePath(slug)}
              variant="outline"
              scheme="danger"
              size="xs"
              leftIcon={LuRadio}
            >
              Ao vivo
            </ButtonLink>
          ) : (
            <ButtonLink
              to={getEventViewPath(slug)}
              variant="outline"
              scheme="neutral"
              size="xs"
            >
              Ver
            </ButtonLink>
          )}
          <ButtonLink
            to={getEventEditPath(slug)}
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

const DayEventsDrawer = ({
  date,
  events,
  open,
  onClose,
}: DayEventsDrawerProps) => {
  const lastDataRef = useRef<{ date: Date; events: CalendarEventItem[] }>({
    date: date ?? new Date(),
    events,
  });

  if (open && date) {
    lastDataRef.current = { date, events };
  }

  const { date: displayDate, events: displayEvents } = lastDataRef.current;

  return (
    <DefaultDrawer
      open={open}
      onClose={onClose}
      side="bottom"
      rounded
      variant="light"
      roundedSize="1rem"
      ariaLabel={`Eventos de ${formatDrawerTitle(displayDate)}`}
    >
      <div className={styles.drawer}>
        <div className={styles.header}>
          <div className={styles.headerText}>
            <h3 className={styles.title}>{formatDrawerTitle(displayDate)}</h3>
            <p className={styles.subtitle}>
              {displayEvents.length}{" "}
              {displayEvents.length === 1 ? "evento" : "eventos"} neste dia
            </p>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Fechar"
          >
            <LuX size={18} />
          </button>
        </div>

        <div className={styles.list}>
          {displayEvents.map((event) => (
            <EventRow key={event.id} event={event} />
          ))}
        </div>
      </div>
    </DefaultDrawer>
  );
};

export default DayEventsDrawer;
