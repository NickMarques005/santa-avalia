import React from "react";
import { FaCheck, FaRegCircle, FaFlag } from "react-icons/fa6";
import { TaskPriority } from "@/shared/types/features/task/task.types";
import styles from "./ChecklistTaskCard.module.scss";
import { ChecklistTaskCardProps } from "./types";
import { formatDueDateLabel } from "@/shared/utils/date/formatDate";

const PRIORITY_COLOR: Record<TaskPriority, string> = {
  low: "#36d671",
  medium: "#e3b93c",
  high: "#d56d31",
  critical: "#d33c3c",
};

const ChecklistTaskCard: React.FC<ChecklistTaskCardProps> = ({
  task,
  onClick,
}) => {
  const dueLabel = formatDueDateLabel(task.dueDate);
  const isOverdue =
    !!task.dueDate &&
    !task.completed &&
    formatDueDateLabel(task.dueDate) === "Atrasada";

  return (
    <li
      className={`${styles.item} ${task.completed ? styles.done : ""}`}
      onClick={() => onClick?.(task)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick?.(task)}
    >
      <span className={styles.icon}>
        {task.completed ? (
          <span className={styles.checkIconWrap}>
            <FaCheck />
          </span>
        ) : (
          <FaRegCircle className={styles.iconPending} />
        )}
      </span>

      <span className={styles.content}>
        <span className={styles.title}>{task.title}</span>

        {(dueLabel || task.priority !== "low") && (
          <span className={styles.meta}>
            {task.priority !== "low" && (
              <span
                className={styles.priorityBadge}
                style={{
                  background: PRIORITY_COLOR[task.priority],
                }}
              >
                <FaFlag size={8} className={styles.priorityIcon} />
                {task.priority === "medium"
                  ? "Média"
                  : task.priority === "high"
                    ? "Alta"
                    : "Crítica"}
              </span>
            )}
            {dueLabel && (
              <span
                className={`${styles.due} ${isOverdue ? styles.overdue : ""}`}
              >
                {dueLabel}
              </span>
            )}
          </span>
        )}
      </span>
    </li>
  );
};

export default ChecklistTaskCard;
