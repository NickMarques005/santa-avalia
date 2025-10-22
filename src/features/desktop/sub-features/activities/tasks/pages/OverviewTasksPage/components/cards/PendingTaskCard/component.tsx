import React from "react";
import styles from "./PendingTaskCard.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { PendingTaskCardProps } from "./types";

const PendingTaskCard: React.FC<PendingTaskCardProps> = ({ task, done = false, onToggle }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLLIElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle?.();
    }
  };

  return (
    <li
      className={styles.card}
      data-done={done ? "true" : "false"}
      role="button"
      tabIndex={0}
      onClick={() => onToggle?.()}
      onKeyDown={handleKeyDown}
      aria-pressed={done}
    >
      <div className={styles.check} aria-hidden>
        {done ? <BaseIcon name="FaCheck" size={16} /> : <BaseIcon name="FaRegCircle" size={16} />}
      </div>

      <div className={styles.content}>
        <div className={styles.row}>
          <div className={styles.title} title={task.title}>{task.title}</div>
          <div className={styles.meta}>
            <span className={styles.priority}>{task.priority ?? "low"}</span>
            {task.dueDate ? <span className={styles.due}>{formatRelativeTimeFromNow(task.dueDate)}</span> : null}
          </div>
        </div>

        {task.related?.label && <div className={styles.related}>{task.related.label}</div>}
      </div>
    </li>
  );
};

export default PendingTaskCard;