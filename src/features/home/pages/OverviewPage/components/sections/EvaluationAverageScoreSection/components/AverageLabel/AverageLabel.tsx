import styles from "../../EvaluationAverageScoreSection.module.scss";
import { AverageLabelProps } from "./types";

/** Label renderizado acima de cada barra exibindo o valor numérico da média */
const AverageLabel = ({
  x = 0,
  y = 0,
  width = 0,
  value,
}: AverageLabelProps) => {
  if (!value) return null;
  return (
    <text
      x={x + width / 2}
      y={y - 7}
      textAnchor="middle"
      className={styles.barLabel}
    >
      {value}
    </text>
  );
};

export default AverageLabel;
