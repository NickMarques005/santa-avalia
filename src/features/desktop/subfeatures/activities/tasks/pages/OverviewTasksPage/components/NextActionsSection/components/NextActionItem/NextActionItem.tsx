import React from "react";
import styles from "../../NextActionsSection.module.scss";
import { LuChevronRight } from "react-icons/lu";
import { taskPriorityMap } from "@/features/tasks/constants/task-priority.map";
import type { ManualTask } from "@/features/tasks/types/task.types";
import { buildTaskContextSubtitle, formatShortDueLabel } from "../../../../helpers/taskOverview.helpers";
import { getTaskRelatedIcon } from "@/features/tasks/constants/taskRelatedIcon.map";

interface NextActionItemProps {
  task: ManualTask;
  onClick?: () => void;
}

const NextActionItem: React.FC<NextActionItemProps> = ({ task, onClick }) => {
  const Icon = getTaskRelatedIcon(task.related?.type);
  const dotColor = taskPriorityMap[task.priority ?? "medium"].color;
  const assignee = task.assignees?.[0];
  const dueLabel = formatShortDueLabel(task.dueDate);

  return (
    <button type="button" className={styles.item} onClick={onClick}>
      <span className={styles.dot} style={{ background: dotColor }} />
      <span className={styles.iconBox}>
        <Icon size={16} />
      </span>

      <span className={styles.textBlock}>
        <span className={styles.itemTitle}>{task.title}</span>
        <span className={styles.itemSubtitle}>
          {buildTaskContextSubtitle(task)}
        </span>
      </span>

      {assignee &&
        (assignee.avatarUrl ? (
          <img src={assignee.avatarUrl} alt="" className={styles.avatar} />
        ) : (
          <span className={styles.avatarInitials}>
            {assignee.name.slice(0, 2).toUpperCase()}
          </span>
        ))}

      <span className={styles.dueLabel}>{dueLabel}</span>
      <LuChevronRight size={16} className={styles.chevron} />
    </button>
  );
};

export default NextActionItem;
