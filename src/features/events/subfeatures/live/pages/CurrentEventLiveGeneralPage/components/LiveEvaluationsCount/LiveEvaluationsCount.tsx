import React from "react";
import clsx from "clsx";
import styles from "./LiveEvaluationsCount.module.scss";

interface LiveEvaluationsCountProps {
  completed: number;
  total: number;
  className?: string;
}

// "X/X avaliações" de um projeto numa sessão. O total é a soma de
// avaliador × vínculo form×projeto designado à sessão — um projeto com 3
// vínculos e 1 avaliador em cada mostra "0/3", não "0/1". Total 0 = nenhum
// vínculo tem avaliador (estado destacado, não um "0/0" silencioso).
const LiveEvaluationsCount: React.FC<LiveEvaluationsCountProps> = ({ completed, total, className }) => {
  if (total === 0) {
    return <span className={clsx(styles.count, styles.empty, className)}>Sem avaliador</span>;
  }

  const isComplete = completed >= total;
  const progress = Math.min(100, Math.round((completed / total) * 100));

  return (
    <span className={clsx(styles.count, isComplete && styles.complete, className)}>
      <span className={styles.text}>
        <strong>
          {completed}/{total}
        </strong>{" "}
        {total === 1 ? "avaliação" : "avaliações"}
      </span>
      <span
        className={styles.track}
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${completed} de ${total} avaliações concluídas`}
      >
        <span className={styles.fill} style={{ width: `${progress}%` }} />
      </span>
    </span>
  );
};

export default LiveEvaluationsCount;
