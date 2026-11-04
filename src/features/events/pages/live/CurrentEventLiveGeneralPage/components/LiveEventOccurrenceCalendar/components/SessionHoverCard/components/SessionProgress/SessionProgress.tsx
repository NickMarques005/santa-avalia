import React from "react";
import styles from "./SessionProgress.module.scss";

interface SessionProgressProps {
  done: number;
  total: number;
}

const SessionProgress: React.FC<SessionProgressProps> = ({ done, total }) => {
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  return (
    <div className={styles.progress}>
      <div className={styles.header}>
        <span>Avaliações</span>
        <span className={styles.value}>
          {done}/{total}
          {total > 0 && ` · ${percent}%`}
        </span>
      </div>
      <div
        className={styles.track}
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${done} de ${total} avaliações concluídas`}
      >
        <div className={styles.fill} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

export default SessionProgress;
