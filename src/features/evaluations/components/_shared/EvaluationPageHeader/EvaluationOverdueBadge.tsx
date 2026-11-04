import React from "react";
import clsx from "clsx";
import { LuClockAlert } from "react-icons/lu";
import styles from "./EvaluationTimerBadge.module.scss";
import { useEvaluationTimer } from "@/app/contexts/local/evaluation-answering/EvaluationTimerContext";

interface EvaluationOverdueBadgeProps {
  /** Modo reduzido (sem legenda) — usado a partir de isMobileLargeDown. */
  compact?: boolean;
}

/**
 * Substitui o timer quando a sessão da avaliação já terminou mas o evento ainda não: ela segue aberta, só que
 * atrasada — o contador mostra quanto falta para o evento fechar (o fim "de verdade" do prazo).
 */
const EvaluationOverdueBadge: React.FC<EvaluationOverdueBadgeProps> = ({ compact = false }) => {
  const { timeRemainingLabel } = useEvaluationTimer();

  if (!timeRemainingLabel) return null;

  return (
    <div
      className={clsx(styles.timerPill, styles.timerPillOverdue, compact && styles.timerPillCompact)}
      role="timer"
      title={compact ? `Atrasada — o evento fecha em ${timeRemainingLabel}` : undefined}
    >
      <span className={clsx(styles.clockDial, styles.overdueIcon)} aria-hidden="true">
        <LuClockAlert size={13} />
      </span>

      <div className={styles.textStack}>
        {!compact && <span className={styles.label}>Atrasada · fecha em</span>}
        <span className={styles.value}>{timeRemainingLabel}</span>
      </div>
    </div>
  );
};

export default EvaluationOverdueBadge;
