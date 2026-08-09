import React from "react";
import classNames from "classnames";
import styles from "./CriticalTasksCard.module.scss";
import { LuTriangleAlert } from "react-icons/lu";

interface CriticalTasksCardProps {
  count: number;
  className?: string;
}

const CriticalTasksCard: React.FC<CriticalTasksCardProps> = ({ count, className }) => {
  return (
    <div className={classNames(styles.card, className)}>
      <span className={styles.icon}>
        <LuTriangleAlert size={16} />
      </span>
      <span className={styles.value}>{count}</span>
      <span className={styles.label}>Críticas</span>
      <span className={styles.hint}>Requer atenção imediata</span>
    </div>
  );
};

export default CriticalTasksCard;