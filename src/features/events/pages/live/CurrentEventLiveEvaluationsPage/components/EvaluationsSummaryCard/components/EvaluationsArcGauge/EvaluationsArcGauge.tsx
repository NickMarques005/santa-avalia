import React, { useId, useMemo } from "react";
import styles from "./EvaluationsArcGauge.module.scss";

interface EvaluationsArcGaugeProps {
  completed: number;
  total: number;
}

// Gauge circular aberto embaixo (270°, gap de 90° centralizado no fundo —
// igual ao mock). Trilha e progresso desenham exatamente o MESMO path
// (calculado uma única vez); o progresso só revela uma fração dele via
// stroke-dasharray/dashoffset — a técnica padrão pra arcos de progresso,
// evita qualquer chance de os dois arcos ficarem desalinhados entre si.
const VIEW_W = 176;
const VIEW_H = 146;
const CENTER_X = VIEW_W / 2;
const CENTER_Y = 80;
const RADIUS = 72;
const STROKE = 16;
const ARC_SPAN = 270;
const GAP_HALF = (360 - ARC_SPAN) / 2;
const START_ANGLE = 180 + GAP_HALF; // ponta inferior-esquerda
const END_ANGLE = -GAP_HALF; // ponta inferior-direita

const polarToCartesian = (angleDeg: number) => {
  const angleRad = (angleDeg * Math.PI) / 180;
  return {
    x: CENTER_X + RADIUS * Math.cos(angleRad),
    y: CENTER_Y - RADIUS * Math.sin(angleRad),
  };
};

// De START_ANGLE (canto inferior-esquerdo) até END_ANGLE (canto
// inferior-direito), passando por 180°(esquerda) → 90°(topo) → 0°(direita).
// sweep-flag=1 é o que percorre esse caminho "por cima" — com sweep-flag=0
// (valor antigo) o SVG desenhava o arco complementar, de cabeça pra baixo.
const start = polarToCartesian(START_ANGLE);
const end = polarToCartesian(END_ANGLE);
const ARC_PATH = `M ${start.x} ${start.y} A ${RADIUS} ${RADIUS} 0 1 1 ${end.x} ${end.y}`;
const ARC_LENGTH = ((ARC_SPAN / 360) * 2 * Math.PI * RADIUS);

const EvaluationsArcGauge: React.FC<EvaluationsArcGaugeProps> = ({ completed, total }) => {
  const gradientId = useId();
  const pct = total > 0 ? Math.min(100, Math.max(0, (completed / total) * 100)) : 0;
  const dashOffset = useMemo(() => ARC_LENGTH * (1 - pct / 100), [pct]);
  const pctLabel = Math.round(pct);

  return (
    <div className={styles.gauge}>
      <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className={styles.svg} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0f766e" />
            <stop offset="100%" stopColor="#5eead4" />
          </linearGradient>
        </defs>

        <path d={ARC_PATH} className={styles.track} strokeWidth={STROKE} fill="none" />
        <path
          d={ARC_PATH}
          stroke={`url(#${gradientId})`}
          strokeWidth={STROKE}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={ARC_LENGTH}
          strokeDashoffset={dashOffset}
          className={styles.progress}
        />
      </svg>

      <div className={styles.center}>
        <span className={styles.value}>
          {completed}/{total}
        </span>
        <span className={styles.caption}>avaliações concluídas</span>
        <span className={styles.pct}>{pctLabel}% do total</span>
      </div>
    </div>
  );
};

export default EvaluationsArcGauge;
