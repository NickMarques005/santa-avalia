import React from "react";
import styles from "./EventPeriodSlotCard.module.scss";
import {
  WeeklySlot,
  SingleSlot,
} from "@/shared/types/features/period/period.types";
import {
  TbClock,
  TbRepeat,
  TbCalendarEvent,
  TbMapPin,
  TbVideo,
  TbCalendarRepeat,
} from "react-icons/tb";
import { formatDateBR } from "@/shared/utils/date/formatDate";
import { EventPeriodSlotCardProps } from "./types";

const WEEKDAY_LABEL = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

const SLOT_COLORS = [
  {
    solid: "#e22948",
    tint: "rgba(226,41,72,0.08)",
    text: "#b91c3a",
    border: "rgba(226,41,72,0.2)",
  },
  {
    solid: "#4f46e5",
    tint: "rgba(79,70,229,0.08)",
    text: "#3730a3",
    border: "rgba(79,70,229,0.2)",
  },
  {
    solid: "#0284c7",
    tint: "rgba(2,132,199,0.08)",
    text: "#0369a1",
    border: "rgba(2,132,199,0.2)",
  },
  {
    solid: "#d97706",
    tint: "rgba(217,119,6,0.08)",
    text: "#b45309",
    border: "rgba(217,119,6,0.2)",
  },
  {
    solid: "#16a34a",
    tint: "rgba(22,163,74,0.08)",
    text: "#15803d",
    border: "rgba(22,163,74,0.2)",
  },
  {
    solid: "#9333ea",
    tint: "rgba(147,51,234,0.08)",
    text: "#7e22ce",
    border: "rgba(147,51,234,0.2)",
  },
  {
    solid: "#0891b2",
    tint: "rgba(8,145,178,0.08)",
    text: "#0e7490",
    border: "rgba(8,145,178,0.2)",
  },
  {
    solid: "#dc2626",
    tint: "rgba(220,38,38,0.08)",
    text: "#b91c1c",
    border: "rgba(220,38,38,0.2)",
  },
];

const RECURRENCE_CONFIG: Record<
  string,
  { label: string; icon: React.ElementType }
> = {
  single: { label: "Único", icon: TbCalendarEvent },
  daily: { label: "Diário", icon: TbRepeat },
  weekly: { label: "Semanal", icon: TbCalendarRepeat },
};

const EventPeriodSlotCard: React.FC<EventPeriodSlotCardProps> = ({
  slot,
  colorIndex = 0,
}) => {
  const color = SLOT_COLORS[colorIndex % SLOT_COLORS.length];
  const recConfig =
    RECURRENCE_CONFIG[slot.recurrence] ?? RECURRENCE_CONFIG.single;
  const RecIcon = recConfig.icon;

  const weeklySlot = slot.recurrence === "weekly" ? (slot as WeeklySlot) : null;
  const singleSlot = slot.recurrence === "single" ? (slot as SingleSlot) : null;

  const recLabel =
    slot.recurrence === "daily" && slot.interval && slot.interval > 1
      ? `A cada ${slot.interval} dias`
      : recConfig.label;

  const hasLocation = !!slot.meta?.locationName;
  const isVirtual = !!slot.meta?.isVirtual;
  const hasDateRange = !!(slot.effectiveStartDate || slot.effectiveEndDate);

  return (
    <div
      className={styles.card}
      style={
        {
          borderColor: color.border,
          "--slot-solid": color.solid,
          "--slot-tint": color.tint,
          "--slot-text": color.text,
        } as React.CSSProperties
      }
    >
      {/* Barra lateral colorida */}
      <div className={styles.colorBar} style={{ background: color.solid }} />

      <div className={styles.body}>
        {/* Header: horário + badge recorrência */}
        <div className={styles.header}>
          <div className={styles.timeBlock}>
            <TbClock
              size={15}
              className={styles.timeIcon}
              style={{ color: color.solid }}
            />
            <span className={styles.timeText}>
              {slot.startTime}
              <span className={styles.timeSep}>–</span>
              {slot.endTime}
            </span>
          </div>
          <span
            className={styles.recBadge}
            style={{
              background: color.tint,
              color: color.text,
              borderColor: color.border,
            }}
          >
            <RecIcon size={13} />
            {recLabel}
          </span>
        </div>

        {/* Título se existir */}
        {slot.meta?.title && (
          <div className={styles.title}>{slot.meta.title}</div>
        )}

        {/* Descrição se existir */}
        {slot.meta?.description && (
          <div className={styles.description}>{slot.meta.description}</div>
        )}

        {/* Footer: metadados secundários */}
        <div className={styles.footer}>
          {/* Data única */}
          {singleSlot?.date && (
            <div className={styles.metaItem}>
              <TbCalendarEvent size={14} className={styles.metaIcon} />
              <span>{formatDateBR(singleSlot.date)}</span>
            </div>
          )}

          {/* Range efetivo */}
          {!singleSlot && hasDateRange && (
            <div className={styles.metaItem}>
              <TbCalendarEvent size={14} className={styles.metaIcon} />
              <span>
                {slot.effectiveStartDate &&
                  formatDateBR(slot.effectiveStartDate)}
                {slot.effectiveStartDate && slot.effectiveEndDate && " – "}
                {slot.effectiveEndDate && formatDateBR(slot.effectiveEndDate)}
              </span>
            </div>
          )}

          {/* Local */}
          {hasLocation && (
            <div className={styles.metaItem}>
              {isVirtual ? (
                <TbVideo size={14} className={styles.metaIcon} />
              ) : (
                <TbMapPin size={14} className={styles.metaIcon} />
              )}
              <span>{slot.meta!.locationName}</span>
            </div>
          )}

          {/* Dias da semana (weekly) */}
          {weeklySlot && weeklySlot.weekdays?.length > 0 && (
            <div className={styles.weekdays}>
              {weeklySlot.weekdays.map((d) => (
                <span
                  key={d}
                  className={styles.weekdayChip}
                  style={{
                    background: color.tint,
                    color: color.text,
                    borderColor: color.border,
                  }}
                >
                  {WEEKDAY_LABEL[d]}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventPeriodSlotCard;
