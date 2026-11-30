import React from "react";
import { TbCalendarEvent, TbCalendarCheck, TbHourglassHigh } from "react-icons/tb";
import { getCountdownUrgency } from "@/features/events/subfeatures/live/helpers/countdownUrgency";
import { formatLiveClock, formatLiveDateTime } from "@/features/events/subfeatures/live/helpers/formatLiveClock";
import LiveHeaderPopoverShell from "../LiveHeaderPopoverShell/LiveHeaderPopoverShell";
import type { LiveHeaderMetrics } from "../../types";
import styles from "./LiveHeaderCountdownPopover.module.scss";

interface LiveHeaderCountdownPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  metrics: Pick<LiveHeaderMetrics, "mode" | "countdown" | "progress">;
  startsAt?: string | null;
  endsAt?: string | null;
}

const URGENCY_HINT = {
  normal: null,
  warning: "Menos de 1 hora para o encerramento.",
  critical: "Encerrando em instantes — finalize as avaliações em andamento.",
} as const;

// Detalhe do tempo do evento: relógio completo (HH:MM:SS), barra de tempo
// decorrido e os marcos de início/término planejados.
const LiveHeaderCountdownPopover: React.FC<LiveHeaderCountdownPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  metrics,
  startsAt,
  endsAt,
}) => {
  const { mode, countdown, progress } = metrics;
  const isFinished = mode === "finished" || !!countdown?.isFinished;
  const isUntilEnd = mode === "untilEnd";
  const urgency = getCountdownUrgency(mode, countdown?.totalMs);
  const elapsedPercent = Math.round(Math.min(1, Math.max(0, progress)) * 100);
  const hint = isFinished ? null : URGENCY_HINT[urgency];

  return (
    <LiveHeaderPopoverShell
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      icon={TbHourglassHigh}
      eyebrow={isFinished ? "Tempo do evento" : isUntilEnd ? "Termina em" : "Começa em"}
      title={isFinished ? "Evento encerrado" : formatLiveClock(countdown)}
      maxWidth={300}
    >
      {isUntilEnd && !isFinished && (
        <div className={styles.elapsed}>
          <div className={styles.elapsedHead}>
            <span>Tempo decorrido</span>
            <span className={styles.elapsedValue}>{elapsedPercent}%</span>
          </div>
          <span
            className={styles.track}
            role="progressbar"
            aria-valuenow={elapsedPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Tempo do evento decorrido"
          >
            <span className={`${styles.fill} ${styles[urgency]}`} style={{ width: `${elapsedPercent}%` }} />
          </span>
        </div>
      )}

      {(startsAt || endsAt) && (
        <ul className={styles.facts}>
          {startsAt && (
            <li className={styles.fact}>
              <TbCalendarEvent size={15} aria-hidden="true" />
              <span className={styles.factLabel}>Início</span>
              <span className={styles.factValue}>{formatLiveDateTime(startsAt)}</span>
            </li>
          )}
          {endsAt && (
            <li className={styles.fact}>
              <TbCalendarCheck size={15} aria-hidden="true" />
              <span className={styles.factLabel}>Término</span>
              <span className={styles.factValue}>{formatLiveDateTime(endsAt)}</span>
            </li>
          )}
        </ul>
      )}

      {hint && <div className={`${styles.hint} ${styles[`hint-${urgency}`]}`}>{hint}</div>}
    </LiveHeaderPopoverShell>
  );
};

export default LiveHeaderCountdownPopover;
