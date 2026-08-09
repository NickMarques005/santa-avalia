import React from "react";
import styles from "./MiniCardStatsRow.module.scss";
import CriticalTasksCard from "../CriticalTasksCard";
import DueTodayCard from "../DueTodayCard";

interface MiniCardStatsRowProps {
  criticalCount: number;
  dueTodayCount: number;
  className?: string;
}

const MiniCardStatsRow: React.FC<MiniCardStatsRowProps> = ({
  criticalCount,
  dueTodayCount,
  className,
}) => {
  return (
    <div className={`${styles.row} ${className ?? ""}`}>
      <CriticalTasksCard count={criticalCount} />
      <DueTodayCard count={dueTodayCount} />
    </div>
  );
};

export default MiniCardStatsRow;
