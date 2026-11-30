import React from "react";
import { FaCalendarDay } from "react-icons/fa6";
import InProgressEventsCard from "./components/InProgressEventsCard";
import StartingSoonEventsCard from "./components/StartingSoonEventsCard";
import styles from "./AvailableEventsHeader.module.scss";
import type { AvailableEventsHeaderProps } from "./types";
import BaseAppHeader from "@/features/app/components/BaseAppHeader";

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
    <BaseAppHeader icon={FaCalendarDay} title={title} subtitle={subtitle} className={styles.pageHeader}>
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
    </BaseAppHeader>
  );
};

export default AvailableEventsHeader;