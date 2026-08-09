import React from "react";
import classNames from "classnames";
import styles from "./DueTodayCard.module.scss";
import { LuClock4 } from "react-icons/lu";

interface DueTodayCardProps {
  count: number;
  className?: string;
}

const DueTodayCard: React.FC<DueTodayCardProps> = ({ count, className }) => {
  return (
    <div className={classNames(styles.card, className)}>
      <span className={styles.icon}>
        <LuClock4 size={16} />
      </span>
      <span className={styles.value}>{count}</span>
      <span className={styles.label}>Hoje</span>
      <span className={styles.hint}>Vencem até o final do dia</span>
    </div>
  );
};

export default DueTodayCard;
