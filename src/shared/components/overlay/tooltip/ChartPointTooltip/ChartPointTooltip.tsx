import React from "react";
import styles from "./ChartPointTooltip.module.scss";

interface ChartPointTooltipProps {
  value: React.ReactNode;
  label?: React.ReactNode;
}

/** Balão compacto de um ponto de gráfico (valor em destaque + rótulo do ponto). Uso: `content` do Tooltip do Recharts. */
const ChartPointTooltip: React.FC<ChartPointTooltipProps> = ({ value, label }) => (
  <div className={styles.tooltip}>
    <strong>{value}</strong>
    {label && <span>{label}</span>}
  </div>
);

export default ChartPointTooltip;
