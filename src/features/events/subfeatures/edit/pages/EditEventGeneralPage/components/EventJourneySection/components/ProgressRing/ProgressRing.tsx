import React, { useId } from "react";
import styles from "./ProgressRing.module.scss";
import { ProgressRingProps } from "./types";

const VIEWBOX = 120;
const STROKE = 13;
const RADIUS = (VIEWBOX - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Anel de progresso em SVG puro (escala com o container via viewBox — sem
// ResizeObserver) com o conteúdo central vindo por `children`.
const ProgressRing: React.FC<ProgressRingProps> = ({
  value,
  children,
  ariaLabel,
}) => {
  const gradientId = `ring-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const clamped = Math.min(100, Math.max(0, value));
  const dashOffset = CIRCUMFERENCE * (1 - clamped / 100);

  return (
    <div
      className={styles.ring}
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <svg
        className={styles.svg}
        viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e8316f" />
            <stop offset="100%" stopColor="#c4124a" />
          </linearGradient>
        </defs>
        <circle
          className={styles.track}
          cx={VIEWBOX / 2}
          cy={VIEWBOX / 2}
          r={RADIUS}
          strokeWidth={STROKE}
        />
        <circle
          className={styles.value}
          cx={VIEWBOX / 2}
          cy={VIEWBOX / 2}
          r={RADIUS}
          strokeWidth={STROKE}
          stroke={`url(#${gradientId})`}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          transform={`rotate(-90 ${VIEWBOX / 2} ${VIEWBOX / 2})`}
        />
      </svg>
      <div className={styles.center}>{children}</div>
    </div>
  );
};

export default ProgressRing;
