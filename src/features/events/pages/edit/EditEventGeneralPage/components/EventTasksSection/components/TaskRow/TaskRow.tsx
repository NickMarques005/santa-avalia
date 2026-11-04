import React from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import styles from "./TaskRow.module.scss";
import { TaskRowProps } from "./types";
import TaskRowProgress from "../TaskRowProgress";
import { getTaskProgress, TASK_SCOPE_LABEL } from "../../helpers/taskDisplay";
import { formatDateBR } from "@/shared/utils/date/formatDate";

// Uma tarefa pendente: marcador · título + "Escopo · prazo" · progresso. A linha
// toda leva pra aba Tarefas e cresce (flex: 1 no <li>) pra preencher a altura.
const TaskRow: React.FC<TaskRowProps> = ({ task, to }) => {
  const dueLabel = task.dueDate ? formatDateBR(task.dueDate) : null;

  return (
    <li className={styles.item}>
      <Link to={to} className={clsx(styles.row, task.overdue && styles.overdue)}>
        <span className={styles.marker} aria-hidden="true" />

        <span className={styles.info}>
          <span className={styles.title} title={task.title}>
            {task.title}
          </span>
          <span className={styles.meta}>
            {TASK_SCOPE_LABEL[task.scope]}
            {dueLabel && <> · {dueLabel}</>}
            {task.overdue && <span className={styles.overdueTag}> · Atrasada</span>}
          </span>
        </span>

        <TaskRowProgress progress={getTaskProgress(task)} status={task.status} />
      </Link>
    </li>
  );
};

export default TaskRow;
