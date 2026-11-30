import React from "react";
import clsx from "clsx";
import styles from "./EvaluationTimerBadge.module.scss";
import TimerDigits from "@/shared/components/display/text/TimerDigits";
import { useEvaluationTimer } from "@/app/contexts/local/evaluation-answering/EvaluationTimerContext";

interface EvaluationTimerBadgeProps {
  /** Modo reduzido (sem legenda) — usado a partir de isMobileLargeDown. */
  compact?: boolean;
}

const EvaluationTimerBadge: React.FC<EvaluationTimerBadgeProps> = ({ compact = false }) => {
  const { timeRemainingLabel, isExpired, isCritical } = useEvaluationTimer();

  if (!timeRemainingLabel) return null;

  const label = isExpired ? "Esgotado" : isCritical ? "Tempo esgotando" : "Tempo restante";

  return (
    <div
      className={clsx(
        styles.timerPill,
        compact && styles.timerPillCompact,
        isCritical && !isExpired && styles.timerPillCritical,
        isExpired && styles.timerPillExpired,
      )}
      role="timer"
      aria-live="polite"
      title={compact ? `${label}: ${timeRemainingLabel}` : undefined}
    >
      <span className={styles.clockDial} aria-hidden="true">
        <span className={styles.clockHand} />
      </span>

      <div className={styles.textStack}>
        {!compact && <span className={styles.label}>{label}</span>}
        <span className={styles.value}>
          <TimerDigits value={timeRemainingLabel} />
        </span>
      </div>
    </div>
  );
};

export default EvaluationTimerBadge;
