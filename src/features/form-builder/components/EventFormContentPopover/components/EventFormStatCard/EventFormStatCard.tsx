import React from "react";
import styles from "./EventFormStatCard.module.scss";
import { EventFormStatCardProps } from "./types";

const EventFormStatCard: React.FC<EventFormStatCardProps> = ({
  icon: Icon,
  label,
  value,
}) => {
  return (
    <div className={styles.card}>
      <div className={styles.iconWrap}>
        {Icon && <Icon size={18} color="currentColor" />}
      </div>
      <div className={styles.info}>
        <div className={styles.value}>{value}</div>
        <div className={styles.label}>{label}</div>
      </div>
    </div>
  );
};

export default EventFormStatCard;
