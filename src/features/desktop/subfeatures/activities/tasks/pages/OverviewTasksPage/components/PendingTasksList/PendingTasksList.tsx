import React, { useCallback, useState } from "react";
import styles from "./PendingTasksList.module.scss";
import { PendingTasksProps } from "./types";
import PendingTaskCard from "../PendingTaskCard";

const PendingTaskList: React.FC<PendingTasksProps> = ({ tasks }) => {
  const [local, setLocal] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(tasks.map((t) => [t.id, !!t.completed])),
  );

  const toggle = useCallback((id: string) => {
    console.log("Toggle tarefa: ", id);
  }, []);

  return (
    <ul className={styles.list}>
      {tasks.map((task) => (
        <PendingTaskCard
          key={task.id}
          task={task}
          done={!!local[task.id]}
          onToggle={() => toggle(task.id)}
        />
      ))}
    </ul>
  );
};

export default PendingTaskList;
