import React from "react";
import type { CalendarCardTarget, CalendarPreviewMode, CalendarSession } from "../../types";
import { formatSessionDay } from "../../helpers/calendarFormat";
import SessionCalendarCard from "../SessionCalendarCard/SessionCalendarCard";
import styles from "./CalendarAgendaList.module.scss";

interface CalendarAgendaListProps {
  days: { key: string; sessions: CalendarSession[] }[];
  timezone: string;
  activeId: string | null;
  onPreview: (target: CalendarCardTarget, anchor: HTMLElement, mode: CalendarPreviewMode) => void;
  onPreviewEnd: () => void;
  onOpen: (sessionId: string) => void;
}

// Abaixo de 600px o mes vira uma agenda agrupada por dia (so dias com sessao).
const CalendarAgendaList: React.FC<CalendarAgendaListProps> = ({
  days,
  timezone,
  activeId,
  onPreview,
  onPreviewEnd,
  onOpen,
}) => {
  if (days.length === 0) return <p className={styles.empty}>Nenhuma sessão neste mês.</p>;

  return (
    <div className={styles.agenda}>
      {days.map((day) => (
        <section key={day.key} className={styles.day} aria-label={formatSessionDay(day.sessions[0].startsAt, timezone)}>
          <h4 className={styles.dayTitle}>{formatSessionDay(day.sessions[0].startsAt, timezone)}</h4>
          {day.sessions.map((session) => (
            <SessionCalendarCard
              key={session.id}
              session={session}
              timezone={timezone}
              isActive={activeId === session.id}
              previewOnTap
              onPreview={onPreview}
              onPreviewEnd={onPreviewEnd}
              onOpen={onOpen}
            />
          ))}
        </section>
      ))}
    </div>
  );
};

export default CalendarAgendaList;
