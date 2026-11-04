import React from "react";
import clsx from "clsx";
import { LuCheck } from "react-icons/lu";
import styles from "./ChecklistTaskItem.module.scss";
import { ChecklistTaskItemProps } from "./types";

const ChecklistTaskItem: React.FC<ChecklistTaskItemProps> = ({ label, done }) => (
  <li className={clsx(styles.item, done && styles.done)}>
    <span className={styles.check} aria-hidden="true">
      {done && <LuCheck size={12} strokeWidth={3.5} />}
    </span>
    <span className={styles.label}>{label}</span>
    <span className={styles.srOnly}>{done ? "Concluída" : "Pendente"}</span>
  </li>
);

export default ChecklistTaskItem;
