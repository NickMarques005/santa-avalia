import React from "react";
import styles from "./EventPeriodSlotCard.module.scss";
import {
  TbCalendarEvent,
  TbCalendarRepeat,
  TbCalendarStats,
  TbMapPin,
  TbRepeat,
  TbVideo,
} from "react-icons/tb";
import { formatDateBR } from "@/shared/utils/date/formatDate";
import {
  WEEKDAY_SHORT_LABELS,
  getPeriodSlotColor,
  getPeriodSlotDurationLabel,
  getPeriodSlotRecurrenceLabel,
  periodSlotColorVars,
} from "@/features/events/helpers/periodSlotDisplay";
import { EventPeriodSlotCardProps } from "./types";

const RECURRENCE_ICON = {
  single: TbCalendarEvent,
  daily: TbRepeat,
  weekly: TbCalendarRepeat,
} as const;

// Ordem de exibição dos dias: segunda → domingo
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];

const EventPeriodSlotCard: React.FC<EventPeriodSlotCardProps> = ({
  slot,
  colorIndex = 0,
  occurrences,
  onMouseEnter,
  onMouseLeave,
}) => {
  const RecIcon = RECURRENCE_ICON[slot.recurrence] ?? TbCalendarEvent;
  const showOccurrences = slot.recurrence !== "single" && occurrences !== undefined;
  const duration = getPeriodSlotDurationLabel(slot.startTime, slot.endTime);
  const weekdays = slot.recurrence === "weekly" ? new Set(slot.weekdays ?? []) : null;

  const dateLabel =
    slot.recurrence === "single"
      ? slot.date && formatDateBR(slot.date)
      : [slot.effectiveStartDate, slot.effectiveEndDate]
          .filter(Boolean)
          .map((d) => formatDateBR(d))
          .join(" – ");

  return (
    <article
      className={styles.card}
      style={periodSlotColorVars(getPeriodSlotColor(colorIndex))}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Coluna do horário — leitura rápida "das 9h às 12h" */}
      <div className={styles.time}>
        <span className={styles.timeStart}>{slot.startTime}</span>
        <span className={styles.timeEnd}>até {slot.endTime}</span>
        {duration && <span className={styles.duration}>{duration}</span>}
      </div>

      <div className={styles.body}>
        <div className={styles.header}>
          <h4 className={styles.title} title={slot.meta?.title ?? undefined}>
            {slot.meta?.title || "Horário sem título"}
          </h4>
          <span className={styles.recBadge}>
            <RecIcon size={12} aria-hidden="true" />
            {getPeriodSlotRecurrenceLabel(slot)}
          </span>
        </div>

        {slot.meta?.description && (
          <p className={styles.description}>{slot.meta.description}</p>
        )}

        {(dateLabel || showOccurrences || slot.meta?.location) && (
          <div className={styles.meta}>
            {dateLabel && (
              <span className={styles.metaItem}>
                <TbCalendarEvent size={14} aria-hidden="true" />
                {dateLabel}
              </span>
            )}
            {showOccurrences && (
              <span className={styles.metaItem}>
                <TbCalendarStats size={14} aria-hidden="true" />
                {occurrences === 1 ? "1 ocorrência" : `${occurrences} ocorrências`}
              </span>
            )}
            {slot.meta?.location && (
              <span className={styles.metaItem} title={slot.meta.location}>
                {slot.meta.isVirtual ? (
                  <TbVideo size={14} aria-hidden="true" />
                ) : (
                  <TbMapPin size={14} aria-hidden="true" />
                )}
                <span className={styles.metaText}>{slot.meta.location}</span>
              </span>
            )}
          </div>
        )}

        {weekdays && weekdays.size > 0 && (
          <ul className={styles.weekdays} aria-label="Dias da semana">
            {WEEK_ORDER.map((d) => (
              <li
                key={d}
                className={weekdays.has(d) ? styles.weekdayActive : styles.weekday}
                aria-hidden={!weekdays.has(d)}
              >
                {WEEKDAY_SHORT_LABELS[d]}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
};

export default EventPeriodSlotCard;
