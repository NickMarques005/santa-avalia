import { ActivityFeedStatCardProps } from "./types";
import styles from "./ActivityFeedStatCard.module.scss";

const ActivityFeedStatCard: React.FC<ActivityFeedStatCardProps> = ({
  title,
  value,
  icon,
  variant,
}) => (
  <div className={`${styles.statCard} ${styles[variant]}`}>
    <div className={styles.header}>
      <div className={styles.iconContainer}>{icon}</div>
    </div>
    <div className={styles.statContent}>
      <div className={styles.statValue}>{value}</div>
      <div className={styles.statTitle}>{title}</div>
    </div>
  </div>
);

export default ActivityFeedStatCard;
