import React from "react";
import styles from "./OverviewHeaderStats.module.scss";
import { OverviewHeaderStatsProps } from "./types";

const OverviewHeaderStats: React.FC<OverviewHeaderStatsProps> = ({ stats }) => {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h2 className={styles.title}>Tarefas — Visão Geral</h2>
        <p className={styles.subtitle}>
          Resumo rápido das suas tarefas e prioridades.
        </p>
      </div>

      <div className={styles.cards}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Pendentes</div>
          <div className={styles.statNumber}>{stats.pending}</div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statLabel}>Críticas</div>
          <div className={styles.statNumber}>{stats.critical}</div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statLabel}>Vencendo hoje</div>
          <div className={styles.statNumber}>{stats.dueToday}</div>
        </div>
      </div>
    </header>
  );
};

export default OverviewHeaderStats;
