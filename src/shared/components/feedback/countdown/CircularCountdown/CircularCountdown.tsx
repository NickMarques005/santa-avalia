import React, { useId } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { TbCheck } from "react-icons/tb";
import styles from "./CircularCountdown.module.scss";
import { CircularCountdownProps } from "./types";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

type Unit = "d" | "h" | "m" | "s";

// unidade mais significativa ainda não-zero — é o número que aparece dentro
// da rosca; muda de granularidade sozinha conforme o tempo esgota (dias →
// horas → minutos → segundos), sem nunca estourar o espaço compacto do anel.
function getHeadlineUnit(c: { days: number; hours: number; minutes: number; seconds: number }): {
  value: number;
  unit: Unit;
} {
  if (c.days > 0) return { value: c.days, unit: "d" };
  if (c.hours > 0) return { value: c.hours, unit: "h" };
  if (c.minutes > 0) return { value: c.minutes, unit: "m" };
  return { value: c.seconds, unit: "s" };
}

// leitura compacta ao lado da rosca — só as 2 unidades mais significativas
// (ex: "2d 04h", "12m 08s"), pra não estourar a largura do header.
function getCompactReadout(c: { days: number; hours: number; minutes: number; seconds: number }): string {
  const all: { value: number; unit: Unit }[] = [
    { value: c.days, unit: "d" },
    { value: c.hours, unit: "h" },
    { value: c.minutes, unit: "m" },
    { value: c.seconds, unit: "s" },
  ];
  const firstNonZero = all.findIndex((p) => p.value > 0);
  const start = firstNonZero === -1 ? all.length - 1 : firstNonZero;
  return all
    .slice(start, start + 2)
    .map((p) => `${p.unit === "d" ? p.value : String(p.value).padStart(2, "0")}${p.unit}`)
    .join(" ");
}

// Countdown em formato de rosca (ring/donut) — o arco representa o tempo
// RESTANTE e esvazia suavemente conforme o evento se aproxima do fim; o
// número central troca de unidade sozinho (d→h→m→s) e anima como um
// "odômetro" a cada mudança. scheme/theme são dois eixos independentes:
// scheme = cor de destaque do arco, theme = paleta de fundo/texto pra
// combinar com a superfície onde ele é usado.
const CircularCountdown: React.FC<CircularCountdownProps> = ({
  countdown,
  progress = 0,
  mode,
  scheme = "default",
  theme = "light",
  size = 44,
  label = "Termina em",
  className,
}) => {
  const gradientId = useId();

  if (!countdown || mode === "none") return null;

  const strokeWidth = Math.max(3, Math.round(size * 0.1));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const remainingFraction = countdown.isFinished ? 0 : 1 - clamp01(progress);
  const dashOffset = circumference * (1 - remainingFraction);

  const headline = countdown.isFinished ? null : getHeadlineUnit(countdown);
  const readout = countdown.isFinished ? "Encerrado" : getCompactReadout(countdown);

  return (
    <div
      className={clsx(
        styles.countdown,
        styles[`scheme-${scheme}`],
        styles[`theme-${theme}`],
        countdown.isFinished && styles.finished,
        className,
      )}
    >
      <div className={styles.ring} style={{ width: size, height: size }}>
        <svg
          className={styles.ringSvg}
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden
        >
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" className={styles.gradientStart} />
              <stop offset="100%" className={styles.gradientEnd} />
            </linearGradient>
          </defs>
          <circle
            className={styles.track}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {!countdown.isFinished && (
            <circle
              className={styles.progressArc}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              strokeWidth={strokeWidth}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
          )}
        </svg>

        <div className={styles.ringCenter}>
          {countdown.isFinished || !headline ? (
            <TbCheck className={styles.finishedIcon} size={Math.round(size * 0.4)} />
          ) : (
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={`${headline.unit}-${headline.value}`}
                className={styles.ringValue}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                {headline.value}
                <span className={styles.ringUnit}>{headline.unit}</span>
              </motion.span>
            </AnimatePresence>
          )}
        </div>
      </div>

      <div className={styles.textGroup}>
        <span className={styles.textLabel}>{countdown.isFinished ? "Evento" : label}</span>
        <span className={styles.textReadout}>{readout}</span>
      </div>
    </div>
  );
};

export default CircularCountdown;
