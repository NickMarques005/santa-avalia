import React from "react";
import clsx from "clsx";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TbCircleCheck, TbHourglassHigh } from "react-icons/tb";
import type { CountdownMode, CountdownResult } from "@/shared/types/time/countdown.types";
import { getCountdownUrgency } from "@/features/events/subfeatures/live/helpers/countdownUrgency";
import styles from "./LiveHeaderCountdownCard.module.scss";

interface LiveHeaderCountdownCardProps {
  countdown?: CountdownResult | null;
  // fração de tempo decorrido (0→1), vinda de useLiveEventCountdown
  progress?: number;
  mode: CountdownMode;
  className?: string;
}


const pad = (value: number) => String(Math.max(0, value)).padStart(2, "0");

interface SegmentProps {
  value: number;
  unit: string;
  reduceMotion: boolean;
}

// Dígitos com efeito "odômetro" — o valor antigo sobe e o novo entra por baixo.
const Segment: React.FC<SegmentProps> = ({ value, unit, reduceMotion }) => (
  <span className={styles.segment}>
    <span className={styles.digits}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          className={styles.digit}
          initial={reduceMotion ? false : { y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { y: -10, opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
        >
          {pad(value)}
        </motion.span>
      </AnimatePresence>
    </span>
    <span className={styles.unit}>{unit}</span>
  </span>
);

// Card de contagem regressiva do header do evento ao vivo — mesma linguagem de
// vidro do LiveHeaderStats/LiveHeaderSessionCard. Mostra o tempo restante em
// blocos (d/h/min/s), uma barra de tempo decorrido e muda de cor conforme o
// fim se aproxima (< 1h alerta, < 10min crítico).
const LiveHeaderCountdownCard: React.FC<LiveHeaderCountdownCardProps> = ({
  countdown,
  progress = 0,
  mode,
  className,
}) => {
  const reduceMotion = useReducedMotion() ?? false;

  if (!countdown || mode === "none") return null;

  const isFinished = mode === "finished" || countdown.isFinished;

  if (isFinished) {
    return (
      <div className={clsx(styles.card, styles.finished, className)}>
        <span className={styles.eyebrow}>
          <TbCircleCheck size={15} aria-hidden="true" />
          Tempo do evento
        </span>
        <span className={styles.finishedText}>Evento encerrado</span>
      </div>
    );
  }

  const urgency = getCountdownUrgency(mode, countdown.totalMs);
  const isUntilEnd = mode === "untilEnd";
  const elapsedPercent = Math.round(Math.min(1, Math.max(0, progress)) * 100);
  const label = isUntilEnd ? "Termina em" : "Começa em";

  return (
    <div className={clsx(styles.card, styles[urgency], className)}>
      <div className={styles.head}>
        <span className={styles.eyebrow}>
          <TbHourglassHigh size={15} aria-hidden="true" />
          {label}
        </span>
        {isUntilEnd && <span className={styles.caption}>{elapsedPercent}% decorrido</span>}
      </div>

      {/* role="timer" sem aria-live: anunciar a cada segundo seria ruído */}
      <div
        className={styles.segments}
        role="timer"
        aria-label={`${label} ${countdown.days} dias, ${countdown.hours} horas e ${countdown.minutes} minutos`}
      >
        {countdown.days > 0 && (
          <>
            <Segment value={countdown.days} unit="dias" reduceMotion={reduceMotion} />
            <span className={styles.separator} aria-hidden="true">
              :
            </span>
          </>
        )}
        <Segment value={countdown.hours} unit="horas" reduceMotion={reduceMotion} />
        <span className={styles.separator} aria-hidden="true">
          :
        </span>
        <Segment value={countdown.minutes} unit="min" reduceMotion={reduceMotion} />
        <span className={styles.separator} aria-hidden="true">
          :
        </span>
        <Segment value={countdown.seconds} unit="seg" reduceMotion={reduceMotion} />
      </div>

      {isUntilEnd && (
        <span
          className={styles.track}
          role="progressbar"
          aria-valuenow={elapsedPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Tempo do evento decorrido"
        >
          <span className={styles.fill} style={{ width: `${elapsedPercent}%` }} />
        </span>
      )}
    </div>
  );
};

export default LiveHeaderCountdownCard;
