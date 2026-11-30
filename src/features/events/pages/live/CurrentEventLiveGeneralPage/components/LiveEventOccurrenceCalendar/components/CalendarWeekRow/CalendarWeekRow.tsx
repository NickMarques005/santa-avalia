import React from "react";
import clsx from "clsx";
import { LuCalendar, LuClockArrowUp } from "react-icons/lu";
import type { CalendarCardTarget, CalendarPreviewMode, CalendarSession } from "../../types";
import type { CalendarDay, PeriodSegment } from "../../helpers/calendarGrid";
import SessionCalendarCard from "../SessionCalendarCard/SessionCalendarCard";
import NeuroNoiseShader from "@/shared/components/primitives/background/NeuroNoiseShader";
import styles from "./CalendarWeekRow.module.scss";

const MAX_VISIBLE_SESSIONS = 2;
const EMPTY: CalendarSession[] = [];

interface CalendarWeekRowProps {
  week: CalendarDay[];
  segment: PeriodSegment | null;
  // trecho da semana nos dias prorrogados
  extension: PeriodSegment | null;
  eventName: string;
  todayKey: string;
  sessionsByDay: Map<string, CalendarSession[]>;
  timezone: string;
  // id da sessao (ou chave do dia) com o card aberto
  activeId: string | null;
  previewOnTap: boolean;
  onPreview: (target: CalendarCardTarget, anchor: HTMLElement, mode: CalendarPreviewMode) => void;
  onPreviewEnd: () => void;
  onOpen: (sessionId: string) => void;
}

// Uma semana: linha adaptativa (alta quando tem sessao, baixa quando nao tem) com a barra do periodo do evento
// por cima. Quando o periodo atravessa semanas, cada semana desenha o seu trecho; so o inicio real e o fim real
// ficam arredondados e so o primeiro trecho leva o nome.
const CalendarWeekRow: React.FC<CalendarWeekRowProps> = ({
  week,
  segment,
  extension,
  eventName,
  todayKey,
  sessionsByDay,
  timezone,
  activeId,
  previewOnTap,
  onPreview,
  onPreviewEnd,
  onOpen,
}) => {
  const hasSessions = week.some((day) => (sessionsByDay.get(day.key) ?? EMPTY).length > 0);

  return (
    <div className={clsx(styles.week, hasSessions ? styles.tall : styles.compact)} role="row">
      {segment && (
        <div
          className={clsx(styles.bar, segment.isStart && styles.barStart, segment.isEnd && styles.barEnd)}
          style={{
            left: `calc(${segment.startCol} * 100% / 7 + ${segment.isStart ? 4 : 0}px)`,
            right: `calc(${6 - segment.endCol} * 100% / 7 + ${segment.isEnd ? 4 : 0}px)`,
          }}
          title={eventName}
        >
          <NeuroNoiseShader color="#9fdcff" highlight="#f2fbff" scale={0.14} intensity={0.4} />
          {segment.isStart && (
            <span className={styles.barLabel}>
              <LuCalendar size={14} aria-hidden="true" />
              <span className={styles.barText}>{eventName}</span>
            </span>
          )}
        </div>
      )}

      {extension && (
        <div
          className={clsx(
            styles.bar,
            styles.barExtension,
            extension.isStart && styles.barStart,
            extension.isEnd && styles.barEnd,
          )}
          style={{
            left: `calc(${extension.startCol} * 100% / 7 + ${extension.isStart ? 4 : 0}px)`,
            right: `calc(${6 - extension.endCol} * 100% / 7 + ${extension.isEnd ? 4 : 0}px)`,
          }}
          title="Prazo prorrogado"
        >
          <NeuroNoiseShader color="#9fdcff" highlight="#f2fbff" scale={0.14} intensity={0.4} />
          {extension.isStart && (
            <span className={styles.barLabel}>
              <LuClockArrowUp size={14} aria-hidden="true" />
              <span className={styles.barText}>Prorrogado</span>
            </span>
          )}
        </div>
      )}

      {week.map((day, col) => {
        const sessions = sessionsByDay.get(day.key) ?? EMPTY;
        const inEvent = !!segment && col >= segment.startCol && col <= segment.endCol;
        const inExtension = !!extension && col >= extension.startCol && col <= extension.endCol;
        const isToday = day.key === todayKey;
        const visible = sessions.slice(0, MAX_VISIBLE_SESSIONS);
        const hidden = sessions.length - visible.length;
        return (
          <div
            key={day.key}
            role="gridcell"
            aria-current={isToday ? "date" : undefined}
            className={clsx(
              styles.cell,
              !day.inMonth && styles.outside,
              inEvent && styles.inEvent,
              inExtension && styles.inExtension,
              (inEvent || inExtension) && styles.underBar,
              isToday && styles.today,
            )}
          >
            <span className={clsx(styles.dayNumber, isToday && styles.todayBadge)}>
              {day.day}
            </span>
            {visible.map((session) => (
              <SessionCalendarCard
                key={session.id}
                session={session}
                timezone={timezone}
                isActive={activeId === session.id}
                previewOnTap={previewOnTap}
                onPreview={onPreview}
                onPreviewEnd={onPreviewEnd}
                onOpen={onOpen}
              />
            ))}
            {hidden > 0 && (
              <button
                type="button"
                className={styles.more}
                aria-haspopup="dialog"
                aria-expanded={activeId === day.key}
                onClick={(event) => onPreview({ kind: "day", id: day.key }, event.currentTarget, "activate")}
              >
                +{hidden} mais
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default React.memo(CalendarWeekRow);
