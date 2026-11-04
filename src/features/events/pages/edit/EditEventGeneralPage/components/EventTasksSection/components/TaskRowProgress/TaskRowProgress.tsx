import React from "react";
import clsx from "clsx";
import styles from "./TaskRowProgress.module.scss";
import { TaskRowProgressProps } from "./types";
import { TASK_STATUS_LABEL } from "../../helpers/taskDisplay";

// Barra + % quando a tarefa tem checklist; sem checklist, o status (a tarefa não
// tem um número honesto de progresso, então não inventamos um).
const TaskRowProgress: React.FC<TaskRowProgressProps> = ({ progress, status }) => {
  if (progress === null) {
    return (
      <span className={clsx(styles.status, styles[`status-${status}`])}>
        {TASK_STATUS_LABEL[status]}
      </span>
    );
  }

  return (
    <div className={styles.progress}>
      <div
        className={styles.track}
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className={styles.fill} style={{ width: `${progress}%` }} />
      </div>
      <span className={styles.percent}>{progress}%</span>
    </div>
  );
};

export default TaskRowProgress;
