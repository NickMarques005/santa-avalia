import React from "react";
import styles from "./EventTaskList.module.scss";
import { EventTaskListProps } from "./types";
import EventTaskCard from "../EventTaskCard";

const EventTaskList: React.FC<EventTaskListProps> = ({ tasks, onOpenMenu }) => {
  return (
    <section className={styles.listWrap}>
      <ul className={styles.list}>
        {tasks.length === 0 ? (
          <li className={styles.empty}>Nenhuma tarefa de evento encontrada.</li>
        ) : (
          tasks.map((t) => (
            <EventTaskCard key={t.id} task={t} onOpenMenu={onOpenMenu} />
          ))
        )}
      </ul>
    </section>
  );
};

export default EventTaskList;
