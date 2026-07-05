import React from "react";
import styles from "./AvailableEventsHeader.module.scss";
import { FaCalendarDay } from "react-icons/fa6";
import InProgressEventsCard from "./components/InProgressEventsCard";
import StartingSoonEventsCard from "./components/StartingSoonEventsCard";
import type { AvailableEventsHeaderProps } from "./types";

const AvailableEventsHeader: React.FC<AvailableEventsHeaderProps> = ({
  title = "Eventos Disponíveis",
  subtitle = "Explore, participe e colabore em eventos acadêmicos.",
  highlights,
  isLoading = false,
  statusFilter,
  onStatusFilterChange,
}) => {
  const isDataLoading = isLoading || !highlights;

  const toggleStatusFilter = (value: "inProgress" | "upcoming") => {
    if (isDataLoading) return;
    onStatusFilterChange(statusFilter === value ? undefined : value);
  };

  return (
    <div className={styles.pageHeader}>
      <div className={styles.titleSection}>
        <div className={styles.iconContainer}>
          <FaCalendarDay size={22} color="#fff" />
        </div>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
      </div>

      <div className={styles.highlightCardsRow}>
        <InProgressEventsCard
          data={highlights?.inProgress ?? null}
          isLoading={isDataLoading}
          isActive={statusFilter === "inProgress"}
          onClick={() => toggleStatusFilter("inProgress")}
        />
        <StartingSoonEventsCard
          data={highlights?.startingSoon ?? null}
          isLoading={isDataLoading}
          isActive={statusFilter === "upcoming"}
          onClick={() => toggleStatusFilter("upcoming")}
        />
      </div>
    </div>
  );
};

export default AvailableEventsHeader;
