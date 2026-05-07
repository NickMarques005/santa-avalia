import React from "react";
import styles from "./SingleFormStatCard.module.scss";
import { SingleFormStatCardProps } from "./types";

const SingleFormStatCard: React.FC<SingleFormStatCardProps> = ({
  icon: Icon,
  label,
  value
}) => {
  return <div className={styles.card}>
      <div className={styles.iconWrap}>
        {Icon && <Icon size={18} color="currentColor" />}
      </div>
      <div className={styles.info}>
        <div className={styles.value}>{value}</div>
        <div className={styles.label}>{label}</div>
      </div>
    </div>;
};

export default SingleFormStatCard;