import React from "react";
import styles from "./MyTaskList.module.scss";
import { MyTaskListProps } from "./types";
import MyTaskCard from "../MyTaskCard";

const MyTaskList: React.FC<MyTaskListProps> = ({
  tasks,
  onToggleDone,
  onOpenMenu,
}) => {
  return (
    <section className={styles.listWrap}>
      <ul className={styles.list} role="list">
        {tasks.length === 0 ? (
          <li className={styles.empty}>Nenhuma tarefa encontrada.</li>
        ) : (
          tasks.map((t) => (
            <MyTaskCard
              key={t.id}
              task={t}
              onToggleDone={onToggleDone}
              onOpenMenu={onOpenMenu}
            />
          ))
        )}
      </ul>
    </section>
  );
};

export default MyTaskList;
