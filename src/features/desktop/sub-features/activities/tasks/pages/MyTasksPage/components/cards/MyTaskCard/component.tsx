import React from "react";
import styles from "./MyTaskCard.module.scss";
import { MyTaskCardProps } from "./types";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import PriorityBadge from "../../../../../components/common/PriorityBadge";
import TagBadge from "../../../../../components/common/TagBadge";
import StatusPill from "../../../../../components/common/StatusPill";

const MyTaskCard: React.FC<MyTaskCardProps> = ({ task, onToggleDone, onOpenMenu }) => {
  const isDone = task.status === "done" || task.completed === true;
  const dueText = task.dueDate ? `Vence ${formatRelativeTimeFromNow(task.dueDate)}` : "Sem prazo";

  return (
    <li
      className={styles.taskCard}
      aria-roledescription="task-row"
      data-completed={isDone ? "true" : "false"}
    >
      <button
        className={`${styles.checkboxWrap} ${isDone ? styles.checkboxDone : ""}`}
        aria-pressed={isDone}
        aria-label={isDone ? "Marcar como não concluída" : "Marcar como concluída"}
        onClick={() => onToggleDone(task.id)}
        type="button"
      >
        {isDone ? <BaseIcon name="FaCheck" size={16} color={"white"} /> : <BaseIcon name="FaRegCircle" size={16} color={"#d7d7d7ff"} />}
      </button>

      <div className={styles.mainTaskContainer}>
        <div className={styles.titleRow}>
          <div className={styles.titleWrap}>
            <div className={styles.title} title={task.title}>
              {task.title}
            </div>

            <div className={styles.metaRow}>
              <PriorityBadge priorityTask={task.priority} />
              {task.tags?.slice(0, 3).map((t) => (
                <TagBadge key={t} text={t} />
              ))}
              {task.related?.label && <span className={styles.relatedLabel}>{task.related.label}</span>}
            </div>
          </div>
        </div>

        <div className={styles.description}>{task.description ?? "—"}</div>
      </div>

      <div className={styles.taskInfoRight}>
        <div className={styles.rightMeta}>
          <div className={styles.due}>
            <span className={styles.dueText}>{dueText}</span>
          </div>
          <StatusPill status={task.status} />
        </div>

        <div className={styles.actions}>
          <button
            className={styles.iconBtn}
            title="Ações"
            onClick={() => onOpenMenu(task.id)}
            aria-label="Abrir ações"
            type="button"
          >
            <BaseIcon name="FaEllipsisVertical" size={16} />
          </button>
        </div>
      </div>
    </li>
  );
};

export default MyTaskCard;