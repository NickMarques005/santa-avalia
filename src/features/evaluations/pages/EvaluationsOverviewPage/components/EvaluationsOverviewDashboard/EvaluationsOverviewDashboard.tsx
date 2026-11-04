import React, { useState } from "react";
import styles from "./EvaluationsOverviewDashboard.module.scss";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import OverviewKpiGrid from "./components/OverviewKpiGrid";
import OverviewChartCard from "./components/OverviewChartCard";
import {
  useGetEvaluationsOverviewChart,
  useGetEvaluationsOverviewStats,
} from "@/features/evaluations/services/useGetEvaluationsOverview.api";
import type { OverviewAggregateScope, OverviewPeriod } from "@/features/evaluations/types/evaluation.overview.types";

const PERIOD_OPTIONS = [
  { value: "7d" as const, label: "7 dias" },
  { value: "30d" as const, label: "30 dias" },
  { value: "semester" as const, label: "Semestre" },
  { value: "all" as const, label: "Tudo" },
];

const SCOPE_HINT: Record<OverviewAggregateScope, string | null> = {
  all: null,
  mine: "Considerando apenas as suas avaliações — o agregado de todos os avaliadores é visível a quem gerencia o evento.",
  mixed: "Eventos que você gerencia incluem todos os avaliadores; nos demais, apenas as suas avaliações.",
};

const EvaluationsOverviewDashboard: React.FC = () => {
  const [period, setPeriod] = useState<OverviewPeriod>("30d");
  const stats = useGetEvaluationsOverviewStats(period);
  const chart = useGetEvaluationsOverviewChart(period);
  const scope = stats.data?.scope ?? chart.data?.scope;

  return (
    <section className={styles.section} aria-labelledby="evaluations-overview-title">
      <div className={styles.header}>
        <div className={styles.titleBlock}>
          <h2 id="evaluations-overview-title" className={styles.title}>
            Visão geral
          </h2>
          {scope && SCOPE_HINT[scope] && <p className={styles.hint}>{SCOPE_HINT[scope]}</p>}
        </div>
        <ToggleGroup options={PERIOD_OPTIONS} value={period} onChange={setPeriod} />
      </div>

      {stats.isLoading || chart.isLoading ? (
        <SkeletonBox height={320} radius="12px" />
      ) : (
        <div className={styles.grid}>
          <OverviewKpiGrid stats={stats.data} isLoading={stats.isLoading} isError={stats.isError} />
          <OverviewChartCard chart={chart.data} isLoading={chart.isLoading} isError={chart.isError} />
        </div>
      )}
    </section>
  );
};

export default EvaluationsOverviewDashboard;
