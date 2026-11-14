import React from "react";
import clsx from "clsx";
import { LuCircleCheck, LuStar, LuTriangleAlert, LuUsers } from "react-icons/lu";
import styles from "./OverviewKpiGrid.module.scss";
import KpiCard from "../KpiCard";
import Sparkline from "@/shared/components/display/chart/Sparkline";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import {
  formatDelta,
  formatPercent,
  formatScore10,
  type DeltaInfo,
} from "@/features/evaluations/helpers/evaluationOverviewFormat.helpers";
import type { EvaluationOverviewStatsResponse } from "@/features/evaluations/types/evaluation.overview.types";

interface OverviewKpiGridProps {
  stats: EvaluationOverviewStatsResponse | undefined;
  isLoading: boolean;
  isError: boolean;
}

const ARROW = { up: "▲", down: "▼", flat: "•" } as const;

const Delta: React.FC<{ info: DeltaInfo | null; suffix?: string }> = ({ info, suffix }) =>
  info ? (
    <span className={clsx(styles.delta, styles[`delta_${info.direction}`])}>
      {ARROW[info.direction]} {info.text}
      {suffix && <span className={styles.deltaSuffix}> {suffix}</span>}
    </span>
  ) : (
    <span>Sem comparação no período</span>
  );

const pluralize = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const OverviewKpiGrid: React.FC<OverviewKpiGridProps> = ({ stats, isLoading, isError }) => {
  const placeholder = isLoading ? "…" : "—";
  const completion = stats?.completionRate;
  const score = stats?.averageScore;
  const attention = stats?.attention;
  const coverage = stats?.coverage;

  return (
    <div className={styles.grid} aria-busy={isLoading}>
      <KpiCard
        icon={LuCircleCheck}
        title="Taxa de conclusão"
        value={completion?.value != null ? formatPercent(completion.value) : placeholder}
        footer={completion && <Delta info={formatDelta(completion.delta, "pp")} suffix="vs. período anterior" />}
        spark={completion && (
          <Sparkline
            data={completion.spark}
            color="#10b981"
            height="100%"
            connectNulls
            formatValue={formatPercent}
            formatLabel={formatDateCompactLabel}
          />
        )}
      />

      <KpiCard
        icon={LuStar}
        title="Nota média"
        value={score?.value != null ? formatScore10(score.value) : placeholder}
        valueSuffix={score?.stdDev != null ? `± ${formatScore10(score.stdDev)}` : undefined}
        footer={score && <Delta info={formatDelta(score.delta, "score")} suffix="vs. período anterior" />}
        spark={score && (
          <Sparkline
            data={score.spark}
            color="#7c6cf0"
            height="100%"
            connectNulls
            formatValue={formatScore10}
            formatLabel={formatDateCompactLabel}
          />
        )}
      />

      <KpiCard
        icon={LuTriangleAlert}
        title="Precisam de atenção"
        value={attention ? attention.total : placeholder}
        footer={
          attention &&
          [
            pluralize(attention.atRisk, "em risco", "em risco"),
            pluralize(attention.overdue, "atrasada", "atrasadas"),
            pluralize(attention.outliers, "outlier", "outliers"),
          ].join(" · ")
        }
        className={clsx(attention && attention.total > 0 && styles.attention)}
      />

      <KpiCard
        icon={LuUsers}
        title="Cobertura de avaliadores"
        value={coverage ? formatPercent(coverage.pct) : placeholder}
        footer={
          coverage ? (
            <>
              <span className={styles.coverageBar} role="img" aria-label={`Cobertura de ${coverage.pct}%`}>
                <span style={{ width: `${coverage.pct}%` }} />
              </span>
              {coverage.assignmentsWithoutEvaluator > 0 ? (
                <span className={styles.coverageWarn}>
                  <LuTriangleAlert size={12} aria-hidden="true" />{" "}
                  {pluralize(coverage.assignmentsWithoutEvaluator, "avaliação sem avaliador", "avaliações sem avaliador")}
                </span>
              ) : (
                <span>Todas as avaliações têm avaliador</span>
              )}
            </>
          ) : (
            !isLoading && !isError && "Disponível para quem gerencia eventos"
          )
        }
      />

      {isError && <p className={styles.error}>Não foi possível carregar os indicadores.</p>}
    </div>
  );
};

export default OverviewKpiGrid;
