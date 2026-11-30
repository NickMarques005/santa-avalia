import React from "react";
import styles from "./SegmentedArcGauge.module.scss";

export interface SegmentedArcGaugeData {
  completed: number;
  inProgress: number;
  pending: number;
  late: number;
  notEvaluated: number;
  noShow: number;
}

interface SegmentedArcGaugeProps {
  data: SegmentedArcGaugeData;
}

// Arco de 270° aberto no canto inferior direito: começa em 90° (embaixo) e
// segue no sentido horário (esquerda, topo) até 360° (lado direito).
const SIZE = 160;
const CENTER = SIZE / 2;
const RADIUS = 66;
const START_DEG = 90;
const SWEEP_DEG = 270;
const GAP_DEG = 3;
const MIN_SEGMENT_DEG = 1;

// Ordem dos segmentos = ordem da legenda.
const SEGMENTS = [
  { key: "completed", className: styles.completed },
  { key: "inProgress", className: styles.inProgress },
  { key: "pending", className: styles.pending },
  { key: "late", className: styles.late },
  { key: "notEvaluated", className: styles.notEvaluated },
  { key: "noShow", className: styles.noShow },
] as const;

// Ponto na circunferência (graus, 0 = eixo +x, sentido horário).
const polar = (deg: number) => {
  const rad = (deg * Math.PI) / 180;
  return { x: CENTER + RADIUS * Math.cos(rad), y: CENTER + RADIUS * Math.sin(rad) };
};

const arcPath = (start: number, end: number) => {
  const s = polar(start);
  const e = polar(end);
  const largeArc = end - start > 180 ? 1 : 0;
  return `M ${s.x} ${s.y} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${e.x} ${e.y}`;
};

const TRACK_PATH = arcPath(START_DEG, START_DEG + SWEEP_DEG);

// O miolo do arco tem largura fixa: "completed/total" encolhe conforme o nº de dígitos
// (até 4 cabe no tamanho cheio; 3+3 já precisa reduzir) com piso para não ficar ilegível.
const valueScale = (digits: number) => (digits <= 4 ? 1 : Math.max(0.5, 1 - (digits - 4) * 0.14));

const SegmentedArcGauge: React.FC<SegmentedArcGaugeProps> = ({ data }) => {
  const total = SEGMENTS.reduce((sum, { key }) => sum + data[key], 0);
  // Finalizadas = com nota + sem nota (não avaliada / não compareceu): nada mais a fazer nelas.
  const finished = data.completed + data.notEvaluated + data.noShow;
  const scale = valueScale(String(finished).length + String(total).length);
  const percent = total === 0 ? 0 : Math.round((finished / total) * 100);

  let cursor = START_DEG;
  const arcs = SEGMENTS.flatMap(({ key, className }) => {
    const count = data[key];
    if (count <= 0) return [];

    const span = (SWEEP_DEG * count) / total;
    const from = cursor + GAP_DEG / 2;
    // Segmento menor que o gap vira um ponto em vez de ângulo negativo.
    const to = Math.max(cursor + span - GAP_DEG / 2, from + MIN_SEGMENT_DEG);
    cursor += span;
    return [{ key, className, d: arcPath(from, to) }];
  });

  return (
    <div className={styles.gauge}>
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className={styles.svg}
        role="img"
        aria-label={`${finished} de ${total} avaliações finalizadas, ${percent}% do total`}
      >
        <path d={TRACK_PATH} className={styles.track} />
        {arcs.map((arc) => (
          <path key={arc.key} d={arc.d} pathLength={1} className={`${styles.segment} ${arc.className}`} />
        ))}
      </svg>

      <div
        className={styles.center}
        style={{ "--value-scale": scale } as React.CSSProperties}
        aria-hidden="true"
      >
        <span className={styles.value}>
          {finished}
          <span className={styles.total}>/{total}</span>
        </span>
        <span className={styles.caption}>avaliações finalizadas</span>
        <span className={styles.percent}>{percent}% do total</span>
      </div>
    </div>
  );
};

export default SegmentedArcGauge;
