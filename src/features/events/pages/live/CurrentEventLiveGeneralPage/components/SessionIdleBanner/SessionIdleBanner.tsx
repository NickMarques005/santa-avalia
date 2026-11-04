import React, { useEffect, useState } from "react";
import { TbClock } from "react-icons/tb";
import Button from "@/shared/components/controls/toggle/button/Button";
import images from "@/shared/utils/ui/images/images";
import {
  formatSessionCountdown,
  formatSessionDayLabel,
  formatSessionTimeRange,
} from "@/features/events/helpers/live/formatSessionIdle";
import type { SessionIdleState } from "@/features/events/helpers/live/resolveSessionIdleState";
import type { Occurrence } from "@/shared/types/features/period/period.types";
import styles from "./SessionIdleBanner.module.scss";

const COUNTDOWN_TICK_MS = 30_000;

export interface SessionIdleStats {
  totalSessions: number;
  completedEvaluations: number;
}

interface SessionIdleBannerProps {
  state: SessionIdleState;
  nextSession?: Occurrence | null;
  stats: SessionIdleStats;
  canManageSessions: boolean;
  // fuso do evento; sem ele, usa o da própria sessão
  timezone?: string;
  onViewSession: () => void;
  onViewResults: () => void;
  onCreateSession: () => void;
}

const pluralize = (count: number, singular: string, plural: string) => `${count} ${count === 1 ? singular : plural}`;

const SessionIdleBanner: React.FC<SessionIdleBannerProps> = ({
  state,
  nextSession,
  stats,
  canManageSessions,
  timezone,
  onViewSession,
  onViewResults,
  onCreateSession,
}) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (state !== "next_today") return;
    const id = window.setInterval(() => setNow(new Date()), COUNTDOWN_TICK_MS);
    return () => window.clearInterval(id);
  }, [state]);

  const renderContent = () => {
    if ((state === "next_today" || state === "next_later") && nextSession) {
      const tz = timezone ?? nextSession.timezone;
      const dayLabel = formatSessionDayLabel(nextSession.startsAt, now, tz);
      const range = formatSessionTimeRange(nextSession.startsAt, nextSession.endsAt, tz);

      return (
        <>
          <h3 className={styles.title}>{nextSession.meta?.title ?? "Próxima sessão"}</h3>
          <div className={styles.metaRow}>
            <span className={styles.metaItem}>
              <TbClock size={16} aria-hidden="true" />
              {dayLabel} · {range}
            </span>
            {state === "next_today" && (
              <span className={styles.countdownPill}>Começa em {formatSessionCountdown(nextSession.startsAt, now)}</span>
            )}
          </div>
          <Button scheme="white" variant="filled" onClick={onViewSession} className={styles.cta}>
            Ver sessão
          </Button>
        </>
      );
    }

    if (state === "finished_all") {
      return (
        <>
          <h3 className={styles.title}>Todas as sessões foram concluídas</h3>
          <p className={styles.subtitle}>
            {pluralize(stats.totalSessions, "sessão", "sessões")} ·{" "}
            {pluralize(stats.completedEvaluations, "avaliação realizada", "avaliações realizadas")}
          </p>
          <Button scheme="white" variant="filled" onClick={onViewResults} className={styles.cta}>
            Ver resultados
          </Button>
        </>
      );
    }

    return (
      <>
        <h3 className={styles.title}>Nenhuma sessão criada ainda</h3>
        <p className={styles.subtitle}>Crie sessões para organizar os projetos por horário</p>
        {canManageSessions && (
          <Button scheme="white" variant="filled" onClick={onCreateSession} className={styles.cta}>
            Criar sessão
          </Button>
        )}
      </>
    );
  };

  return (
    <header className={styles.banner}>
      <img
        src={images.event_images.illustrations.live_event_current_session_background_illustration}
        alt=""
        aria-hidden="true"
        className={styles.art}
        loading="lazy"
        decoding="async"
      />
      <div className={styles.content}>
        <span className={styles.chip}>Sem sessão ao vivo</span>
        {renderContent()}
      </div>
    </header>
  );
};

export default SessionIdleBanner;
