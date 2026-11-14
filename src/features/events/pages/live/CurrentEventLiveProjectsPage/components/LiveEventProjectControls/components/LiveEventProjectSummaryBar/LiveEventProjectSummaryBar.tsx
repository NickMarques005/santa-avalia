import React from "react";
import { LIVE_PROJECT_STATE_CONFIG } from "@/features/events/constants/liveProjectControls.options";
import type { LiveEventProjectSummary } from "@/features/events/types/event.live.project.types";
import styles from "./LiveEventProjectSummaryBar.module.scss";

interface LiveEventProjectSummaryBarProps {
  summary: LiveEventProjectSummary;
}

interface SummaryItem {
  key: string;
  label: string;
  color: string;
}

const plural = (count: number, singular: string, pluralForm: string) => (count === 1 ? singular : pluralForm);

const LiveEventProjectSummaryBar: React.FC<LiveEventProjectSummaryBarProps> = ({ summary }) => {
  const items: SummaryItem[] = [
    {
      key: "total",
      label: `${summary.total} ${plural(summary.total, "projeto", "projetos")}`,
      color: "#1e4e9a", // $live-navy-500
    },
    {
      key: "completed",
      label: `${summary.completed} ${plural(summary.completed, "avaliado", "avaliados")}`,
      color: LIVE_PROJECT_STATE_CONFIG.completed.color,
    },
    {
      key: "in_progress",
      label: `${summary.inProgress} em andamento`,
      color: LIVE_PROJECT_STATE_CONFIG.in_progress.color,
    },
    {
      key: "pending",
      label: `${summary.pending} ${plural(summary.pending, "pendente", "pendentes")}`,
      color: LIVE_PROJECT_STATE_CONFIG.pending.color,
    },
  ];

  // só aparece quando existe — é um alerta, não uma métrica de rotina
  if (summary.unassigned > 0) {
    items.push({
      key: "unassigned",
      label: `${summary.unassigned} sem avaliador`,
      color: LIVE_PROJECT_STATE_CONFIG.unassigned.color,
    });
  }

  return (
    <ul className={styles.summary} aria-label="Resumo dos projetos">
      {items.map((item) => (
        <li key={item.key} className={styles.item}>
          <span className={styles.dot} style={{ background: item.color }} />
          {item.label}
        </li>
      ))}
    </ul>
  );
};

export default LiveEventProjectSummaryBar;
