import React, { memo, useEffect, useRef } from "react";
import clsx from "clsx";
import { LuCalendar, LuClock } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import type { CalendarSession } from "../../types";
import {
  STATUS_LABEL,
  formatRemaining,
  formatSessionDay,
  formatSessionTime,
  formatSessionTimeRange,
} from "../../helpers/calendarFormat";
import SessionProgress from "./components/SessionProgress/SessionProgress";
import SessionProjectsSection from "./components/SessionProjectsSection/SessionProjectsSection";
import SessionEvaluatorsSection from "./components/SessionEvaluatorsSection/SessionEvaluatorsSection";
import styles from "./SessionHoverCard.module.scss";

interface SessionHoverCardProps {
  session: CalendarSession;
  now: number;
  timezone: string;
  isLoadingDetails: boolean;
  canManageResources: boolean;
  autoFocus?: boolean;
  // true dentro do bottom sheet: sem borda/sombra e sem largura fixa
  embedded?: boolean;
  onViewSession: (sessionId: string) => void;
  onViewProjects: (sessionId: string) => void;
  onOpenProject: (projectId: string) => void;
  onAssignProjects: () => void;
  onFocusEnter?: () => void;
  onFocusLeave?: () => void;
}

function resolveTimeLine(
  session: CalendarSession,
  now: number,
  timezone: string,
): string {
  const range = formatSessionTimeRange(
    session.startsAt,
    session.endsAt,
    timezone,
  );
  if (session.status === "live")
    return `${range} · Termina em ${formatRemaining(Date.parse(session.endsAt) - now)}`;
  if (session.status === "scheduled")
    return `${range} · Começa em ${formatRemaining(Date.parse(session.startsAt) - now)}`;
  return `${range} · Encerrada às ${formatSessionTime(session.endsAt, timezone)}`;
}

// Card do popover/bottom sheet: o conteudo rola, o rodape (acoes) fica fixo.
const SessionHoverCard: React.FC<SessionHoverCardProps> = ({
  session,
  now,
  timezone,
  isLoadingDetails,
  canManageResources,
  autoFocus,
  embedded,
  onViewSession,
  onViewProjects,
  onOpenProject,
  onAssignProjects,
  onFocusEnter,
  onFocusLeave,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoFocus) rootRef.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  // So conta como "saiu do card" quando o foco foi para um elemento de fora. Sem relatedTarget (botao que ficou
  // desabilitado, Safari que nao foca botao ao clicar, janela sem foco) o foco nao foi para outro lugar: o card
  // fecha por mouse-leave, Esc ou clique fora.
  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget as Node | null;
    if (next && !event.currentTarget.contains(next)) onFocusLeave?.();
  };

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label={`Detalhes da sessão ${session.title}`}
      tabIndex={-1}
      className={clsx(
        styles.card,
        styles[session.status],
        embedded && styles.embedded,
      )}
      onFocus={onFocusEnter}
      onBlur={handleBlur}
    >
      <div className={styles.content}>
        <span className={styles.statusChip}>
          {session.status === "live" && (
            <span className={styles.statusDot} aria-hidden="true" />
          )}
          {STATUS_LABEL[session.status]}
        </span>

        <h3 className={styles.title}>{session.title}</h3>

        <div className={styles.infoRows}>
          <span className={styles.infoRow}>
            <LuCalendar size={14} aria-hidden="true" />
            {formatSessionDay(session.startsAt, timezone)}
          </span>
          <span className={styles.infoRow}>
            <LuClock size={14} aria-hidden="true" />
            {resolveTimeLine(session, now, timezone)}
          </span>
        </div>

        <SessionProgress
          done={session.evaluationsDone}
          total={session.evaluationsTotal}
        />

        <SessionProjectsSection
          projects={session.projects}
          isLoading={isLoadingDetails}
          canManageResources={canManageResources}
          onOpenProject={onOpenProject}
          onAssignProjects={onAssignProjects}
        />
        <SessionEvaluatorsSection
          evaluators={session.evaluators}
          isLoading={isLoadingDetails}
        />
      </div>

      <div className={styles.footer}>
        <Button
          scheme="neutral"
          variant="filled"
          size="sm"
          onClick={() => onViewSession(session.id)}
        >
          Ver sessão
        </Button>
        <Button
          scheme="neutral"
          variant="outline"
          size="sm"
          onClick={() => onViewProjects(session.id)}
        >
          Ver projetos
        </Button>
      </div>
    </div>
  );
};

export default memo(SessionHoverCard);
