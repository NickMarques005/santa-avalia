import React from "react";
import clsx from "clsx";
import { TbAlertTriangle, TbChevronRight, TbClipboardText } from "react-icons/tb";
import styles from "./EvaluationsSummaryCard.module.scss";
import EvaluationsArcGauge from "./components/EvaluationsArcGauge";
import images from "@/shared/utils/ui/images/images";
import type { EventLiveDashboardStats } from "@/features/events/types/event.live.types";

interface EvaluationsSummaryCardProps {
  dashboard: EventLiveDashboardStats | null;
  isLoading: boolean;
}

interface LegendRow {
  key: string;
  label: string;
  value: number;
  tone: "completed" | "inProgress" | "pending" | "overdue";
}

const EvaluationsSummaryCard: React.FC<EvaluationsSummaryCardProps> = ({ dashboard, isLoading }) => {
  const total = dashboard?.totalScheduledEvaluations ?? 0;
  const completed = dashboard?.completedCount ?? 0;
  const inProgress = dashboard?.inProgressCount ?? 0;
  const pending = dashboard?.pendingCount ?? 0;
  // "Atrasadas" não é um EvaluationStatus próprio — é a leitura de negócio pra
  // avaliações cuja janela já fechou sem conclusão (not_evaluated + no_show).
  const overdue = (dashboard?.notEvaluatedCount ?? 0) + (dashboard?.noShowCount ?? 0);

  const legend: LegendRow[] = [
    { key: "completed", label: "Concluídas", value: completed, tone: "completed" },
    { key: "inProgress", label: "Em andamento", value: inProgress, tone: "inProgress" },
    { key: "pending", label: "Pendentes", value: pending, tone: "pending" },
    { key: "overdue", label: "Atrasadas", value: overdue, tone: "overdue" },
  ];

  return (
    <div className={styles.card}>
      <div className={styles.head}>
        <span className={styles.headIcon}>
          <TbClipboardText size={20} />
        </span>
        <h3 className={styles.headTitle}>Resumo das Avaliações</h3>
        <img
          src={images.home_images.illustrations.home_events_seahorse}
          alt=""
          aria-hidden="true"
          className={styles.mascot}
        />
      </div>

      {isLoading ? (
        <div className={styles.skeletonBody} aria-busy="true">
          <div className={styles.skeletonCircle} />
          <div className={styles.skeletonLines}>
            <div className={styles.skeletonBlock} style={{ width: "70%" }} />
            <div className={styles.skeletonBlock} style={{ width: "90%" }} />
            <div className={styles.skeletonBlock} style={{ width: "60%" }} />
          </div>
        </div>
      ) : (
        <div className={styles.body}>
          <div className={styles.statsRow}>
            <EvaluationsArcGauge completed={completed} total={total} />

            <ul className={styles.legend}>
              {legend.map((row) => (
                <li key={row.key} className={styles.legendRow}>
                  <span className={clsx(styles.legendDot, styles[`tone-${row.tone}`])} aria-hidden="true" />
                  <span className={styles.legendLabel}>{row.label}</span>
                  <span className={styles.legendValue}>{row.value}</span>
                </li>
              ))}
            </ul>
          </div>

          {overdue > 0 && (
            <div className={styles.alertRow}>
              <TbAlertTriangle size={16} />
              <span>
                {overdue} {overdue === 1 ? "avaliação requer" : "avaliações requerem"} atenção
              </span>
              <TbChevronRight size={15} className={styles.alertChevron} aria-hidden="true" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EvaluationsSummaryCard;
