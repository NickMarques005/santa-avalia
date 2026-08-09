import React from "react";
import styles from "./NextActionsSection.module.scss";
import type { ManualTask } from "@/features/tasks/types/task.types";
import NextActionItem from "./components/NextActionItem";

interface NextActionsSectionProps {
  tasks: ManualTask[];
  onViewAll?: () => void;
  onTaskClick?: (task: ManualTask) => void;
}

const NextActionsSection: React.FC<NextActionsSectionProps> = ({
  tasks,
  onViewAll,
  onTaskClick,
}) => (
  <div className={styles.section}>
    <div className={styles.header}>
      <div className={styles.headerLeft}>
        <h3 className={styles.title}>Próximas ações</h3>
        <span className={styles.countBadge}>{tasks.length}</span>
      </div>
      {onViewAll && (
        <button type="button" className={styles.viewAll} onClick={onViewAll}>
          Ver todas
        </button>
      )}
    </div>

    <div className={styles.list}>
      {tasks.map((task) => (
        <NextActionItem
          key={task.id}
          task={task}
          onClick={() => onTaskClick?.(task)}
        />
      ))}
    </div>
  </div>
);

export default NextActionsSection;
