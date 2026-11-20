import React, { useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import ChartTooltip from "@/shared/components/overlay/tooltip/ChartTooltip/ChartTooltip";
import { RechartsPayloadEntry } from "@/shared/components/overlay/tooltip/ChartTooltip/types";
import { EVALUATION_COMPLETION_STATUS_CONFIG } from "@/features/home/constants/evaluationCompletionStatusConfig";
import type { HomeInsightsOverview } from "@/features/home/types/home-insights.types";
import type { CompletionSlice } from "./types";
import styles from "./EvaluationCompletionSection.module.scss";

const OUTER_RADIUS = "86%";
const INNER_RADIUS = "58%";

interface EvaluationCompletionCardProps {
  /** Status das avaliações somando os eventos que gerencio. */
  completion?: HomeInsightsOverview["completion"];
}

const EvaluationCompletionCard: React.FC<EvaluationCompletionCardProps> = ({ completion }) => {
  const slices = useMemo<CompletionSlice[]>(
    () => [
      { key: "completed", value: completion?.completed ?? 0 },
      { key: "pending", value: completion?.pending ?? 0 },
      { key: "absent", value: completion?.absent ?? 0 },
    ],
    [completion],
  );
  const total = slices.reduce((sum, s) => sum + s.value, 0);

  return (
    <HomeCardSection
      header={{
        title: "Desempenho das Avaliações",
        subtitle: "Status das avaliações dos seus eventos",
      }}
      style={{ flex: "1.2" }}
    >
      <div className={styles.chartArea}>
        <div className={styles.chartWrapper}>
          <div className={styles.donutContainer}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <defs>
                  <filter
                    id="donut-shadow"
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="2"
                      stdDeviation="3"
                      floodOpacity="0.10"
                    />
                  </filter>
                </defs>
                <Pie
                  data={slices}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius={INNER_RADIUS}
                  outerRadius={OUTER_RADIUS}
                  paddingAngle={3}
                  cornerRadius={4}
                  strokeWidth={0}
                  filter="url(#donut-shadow)"
                  startAngle={90}
                  endAngle={-270}
                >
                  {slices.map((slice) => {
                    const config = EVALUATION_COMPLETION_STATUS_CONFIG.find(
                      (s) => s.key === slice.key,
                    );
                    return (
                      <Cell
                        key={slice.key}
                        fill={config?.color ?? "#e5e7eb"}
                        style={{ outline: "none" }}
                      />
                    );
                  })}
                </Pie>
                <Tooltip
                  content={<FloatingChartTooltip content={
                    <ChartTooltip
                      formatEntry={(p: RechartsPayloadEntry) => {
                        const key = p.payload["key"] as string;
                        const config = EVALUATION_COMPLETION_STATUS_CONFIG.find(
                          (s) => s.key === key,
                        );
                        return {
                          label: config?.label ?? key,
                          value: p.value,
                          color: config?.color,
                        };
                      }}
                    />
                  } />}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className={styles.donutCenter}>
              <span className={styles.donutTotal}>{total}</span>
              <span className={styles.donutLabel}>Avaliações</span>
            </div>
          </div>
        </div>

        <div className={styles.legendList}>
          {EVALUATION_COMPLETION_STATUS_CONFIG.map((config) => {
            const slice = slices.find((s) => s.key === config.key);
            const count = slice?.value ?? 0;
            const pct = total > 0 ? Math.round((count / total) * 100) : 0;

            return (
              <div key={config.key} className={styles.legendItem}>
                <span
                  className={styles.legendVerticalLine}
                  style={{ background: config.color }}
                />
                <div className={styles.legendContent}>
                  <div className={styles.legendTop}>
                    <span className={styles.legendName}>{config.label}</span>
                  </div>
                  <div className={styles.legendValueRow}>
                    <span className={styles.legendCount}>{count}</span>
                    <span className={styles.legendPct}>{pct}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </HomeCardSection>
  );
};

export default EvaluationCompletionCard;
