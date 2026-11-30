import React from "react";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";
import images from "@/shared/utils/ui/images/images";
import type { CalendarCardTarget, CalendarPreviewMode, CalendarSession } from "../../types";
import { formatSessionDay } from "../../helpers/calendarFormat";
import SessionCalendarCard from "../SessionCalendarCard/SessionCalendarCard";
import styles from "./CalendarAgendaList.module.scss";

// Mês mais próximo com sessão, para o vazio oferecer o atalho até lá.
export interface AgendaJumpTarget {
  direction: "next" | "prev";
  monthLabel: string;
  onJump: () => void;
}

interface CalendarAgendaListProps {
  days: { key: string; sessions: CalendarSession[] }[];
  monthLabel: string;
  jumpTarget: AgendaJumpTarget | null;
  timezone: string;
  activeId: string | null;
  onPreview: (target: CalendarCardTarget, anchor: HTMLElement, mode: CalendarPreviewMode) => void;
  onPreviewEnd: () => void;
  onOpen: (sessionId: string) => void;
}

const EMPTY_DESCRIPTION = {
  next: (month: string) => `A próxima sessão do evento acontece em ${month}.`,
  prev: (month: string) => `As últimas sessões do evento foram em ${month}.`,
};

// Abaixo de 600px o mes vira uma agenda agrupada por dia (so dias com sessao).
const CalendarAgendaList: React.FC<CalendarAgendaListProps> = ({
  days,
  monthLabel,
  jumpTarget,
  timezone,
  activeId,
  onPreview,
  onPreviewEnd,
  onOpen,
}) => {
  if (days.length === 0) {
    return (
      <EmptyStateFallback
        title={`Sem sessões em ${monthLabel}`}
        description={
          jumpTarget
            ? EMPTY_DESCRIPTION[jumpTarget.direction](jumpTarget.monthLabel)
            : "Este evento ainda não tem sessões agendadas."
        }
        illustrationSrc={images.state_images.illustrations.small_calendar_empty}
        illustrationAlt=""
        size="small"
        variant="minimal"
        className={styles.empty}
        cta={
          jumpTarget && (
            <Button
              scheme="primary"
              variant="outline"
              size="sm"
              leftIcon={jumpTarget.direction === "prev" ? LuArrowLeft : undefined}
              rightIcon={jumpTarget.direction === "next" ? LuArrowRight : undefined}
              onClick={jumpTarget.onJump}
            >
              Ir para {jumpTarget.monthLabel}
            </Button>
          )
        }
      />
    );
  }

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
