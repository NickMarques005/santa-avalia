import React, { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { LuHourglass } from "react-icons/lu";
import styles from "./EvaluationStatusPopover.module.scss";
import { useEvaluationTimer } from "@/app/contexts/local/evaluation-answering/EvaluationTimerContext";
import { formatHourFromISOString } from "@/shared/utils/date/formatDate";

const pad = (value: number) => String(value).padStart(2, "0");

// Tick só enquanto o popover está aberto — evita re-render por segundo em
// telas onde o usuário não está olhando pro detalhe do timer.
function useDetailedCountdown(deadline: string | null, active: boolean) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!active || !deadline) return;
    setNow(Date.now());
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [active, deadline]);

  return useMemo(() => {
    if (!deadline) {
      return { hours: 0, minutes: 0, seconds: 0, now };
    }
    const remainingMs = Math.max(0, Date.parse(deadline) - now);
    const totalSeconds = Math.floor(remainingMs / 1000);
    return {
      hours: Math.floor(totalSeconds / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
      now,
    };
  }, [deadline, now]);
}

interface EvaluationStatusPopoverTimerSectionProps {
  windowStart: string | null;
  isOpen: boolean;
}

/**
 * Só é montado quando a página está dentro de EvaluationTimerProvider
 * (fluxo de responder avaliação) — ver EvaluationStatusPopover.
 */
const EvaluationStatusPopoverTimerSection: React.FC<EvaluationStatusPopoverTimerSectionProps> = ({
  windowStart,
  isOpen,
}) => {
  const { deadline, isExpired, isLate, isCritical } = useEvaluationTimer();
  const { hours, minutes, seconds, now } = useDetailedCountdown(deadline, isOpen);

  const progressPct = useMemo(() => {
    if (!windowStart || !deadline) return null;
    const startMs = Date.parse(windowStart);
    const endMs = Date.parse(deadline);
    if (!(endMs > startMs)) return null;
    return Math.min(100, Math.max(0, ((now - startMs) / (endMs - startMs)) * 100));
  }, [windowStart, deadline, now]);

  return (
    <section
      className={clsx(
        styles.timerSection,
        isCritical && !isExpired && styles.timerSectionCritical,
        isExpired && styles.timerSectionExpired,
      )}
    >
      <div className={styles.timerSectionHeader}>
        <span className={styles.sectionLabel}>
          <LuHourglass size={13} />
          {isExpired ? "Tempo esgotado" : isLate ? "Atrasada · prazo final" : "Horário até término"}
        </span>
        {deadline && (
          <span className={styles.timerDeadline}>
            Término às {formatHourFromISOString(deadline)}
          </span>
        )}
      </div>

      {deadline ? (
        <>
          <div className={styles.timerDigits}>
            <div className={styles.timerSegment}>
              <span className={styles.timerSegmentValue}>{pad(hours)}</span>
              <span className={styles.timerSegmentLabel}>horas</span>
            </div>
            <span className={styles.timerColon}>:</span>
            <div className={styles.timerSegment}>
              <span className={styles.timerSegmentValue}>{pad(minutes)}</span>
              <span className={styles.timerSegmentLabel}>min</span>
            </div>
            <span className={styles.timerColon}>:</span>
            <div className={styles.timerSegment}>
              <span className={styles.timerSegmentValue}>{pad(seconds)}</span>
              <span className={styles.timerSegmentLabel}>seg</span>
            </div>
          </div>

          {progressPct !== null && (
            <div className={styles.progressTrack}>
              <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
            </div>
          )}
        </>
      ) : (
        <span className={styles.emptyText}>Sem prazo definido para esta avaliação.</span>
      )}
    </section>
  );
};

export default EvaluationStatusPopoverTimerSection;
