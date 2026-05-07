import React from "react";
import styles from "./AvailableEventsHeader.module.scss";
import { AvailableEventsHeaderProps } from "./types";
import { FcCalendar } from "react-icons/fc";
import { FaCalendarDay } from "react-icons/fa6";

const AvailableEventsHeader: React.FC<AvailableEventsHeaderProps> = ({
  title = "Eventos Disponíveis",
  subtitle = "Explore e participe dos eventos acadêmicos",
  icon: Icon = FaCalendarDay,
  statLabel = "Eventos",
  statValue = 0,
}) => {
  return (
    <div className={styles.pageHeader}>
      <div className={styles.headerTitle}>
        <div className={styles.iconContainer}>
          {Icon && <Icon size={24} color="#fff" />}
        </div>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
      </div>

      <div className={styles.headerStats}>
        <div className={styles.statCard}>
          <div className={styles.statIconContainer}>
            <FcCalendar />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{statValue}</span>
            <span className={styles.statLabel}>{statLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvailableEventsHeader;
