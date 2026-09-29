import React from "react";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import type { TaskChecklistItem } from "@/features/tasks/types/task.types";
import styles from "./TaskChecklistViewer.module.scss";

export interface TaskChecklistViewerProps {
  checklist: TaskChecklistItem[];
  onToggle: (item: TaskChecklistItem) => void;
  disabled?: boolean;
}

const TaskChecklistViewer: React.FC<TaskChecklistViewerProps> = ({
  checklist,
  onToggle,
  disabled,
}) => {
  if (checklist.length === 0) return null;

  const done = checklist.filter((item) => item.done).length;
  const percent = Math.round((done / checklist.length) * 100);

  return (
    <div className={styles.wrapper}>
      <div className={styles.progressRow}>
        <span className={styles.progressLabel}>
          {done}/{checklist.length} concluídos
        </span>
        <GenericProgressBar progress={percent} height={6} color="#e62929" />
      </div>

      <ul className={styles.list}>
        {checklist.map((item) => (
          <li key={item.id} className={styles.item}>
            <DefaultCheckbox
              checked={item.done}
              onChange={() => onToggle(item)}
              disabled={disabled}
              size={16}
              color={"#e62929"}
              ariaLabel={item.done ? `Desmarcar ${item.label}` : `Concluir ${item.label}`}
            />
            <span className={`${styles.itemLabel} ${item.done ? styles.itemLabelDone : ""}`}>
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskChecklistViewer;
