import React from "react";
import styles from "./PriorityBadge.module.scss";
import { PriorityBadgeProps } from "./types";

const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priorityTask }) => {
  const map: Record<
    NonNullable<PriorityBadgeProps["priorityTask"]>,
    { label: string; cls: string }
  > = {
    low: { label: "Baixa", cls: styles.priorityLow },
    medium: { label: "Média", cls: styles.priorityMedium },
    high: { label: "Alta", cls: styles.priorityHigh },
    critical: { label: "Crítica", cls: styles.priorityCritical },
  };
  const v = priorityTask ?? "low";
  return (
    <span className={`${styles.priorityBadge} ${map[v].cls}`}>
      {map[v].label}
    </span>
  );
};

export default PriorityBadge;
