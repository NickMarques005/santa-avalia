import styles from "./MyActivityStatCard.module.scss";
import clsx from "clsx";
import { LuArrowUp, LuArrowDown } from "react-icons/lu";
import { MyActivityStatCardProps } from "./types";

const MyActivityStatCard: React.FC<MyActivityStatCardProps> = ({
  title,
  value,
  sublabel,
  trend,
  hero = false,
}) => {
  const showTrend = trend !== undefined;
  const isPositive = showTrend && trend >= 0;

  return (
    <div className={clsx(styles.statCard, hero && styles.hero)}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
      </div>

      <div className={styles.valueRow}>
        <span className={styles.value}>{value}</span>
        {showTrend && (
          <span className={clsx(styles.trendBadge, isPositive ? styles.trendUp : styles.trendDown)}>
            {isPositive ? <LuArrowUp size={11} /> : <LuArrowDown size={11} />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>

      {sublabel && <span className={styles.sublabel}>{sublabel}</span>}
    </div>
  );
};

export default MyActivityStatCard;