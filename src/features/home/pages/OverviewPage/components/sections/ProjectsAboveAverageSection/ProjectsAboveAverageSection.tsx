import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import styles from "./ProjectsAboveAverageSection.module.scss";
import { getProjectsAboveAverage } from "@/features/home/helpers/getProjectsAboveAverage";
import type { HomeScoreDistribution } from "@/features/home/types/home-insights.types";
import { ChartSegment } from "@/shared/types/charts/base-chart.types";

interface DonutChartProps {
  segments: ChartSegment[];
  total: number;
  centerLabel: string;
  centerSub: string;
}

const DonutChart: React.FC<DonutChartProps> = ({
  segments,
  total,
  centerLabel,
  centerSub,
}) => {
  const size = 180;

  return (
    <div className={styles.donutWrapper}>
      <PieChart width={size} height={size}>
        <Pie
          data={segments}
          cx={size / 2 - 4}
          cy={size / 2 - 4}
          innerRadius={52}
          outerRadius={72}
          dataKey="value"
          startAngle={90}
          endAngle={-270}
          strokeWidth={0}
          paddingAngle={2}
          isAnimationActive
          animationDuration={800}
          animationEasing="ease-out"
          nameKey="label"
        >
          {segments.map((seg, i) => (
            <Cell key={i} fill={seg.color} />
          ))}
        </Pie>
        <Tooltip content={<FloatingChartTooltip />}
          formatter={(value: number, name: string) => [
            `${value} projetos (${total > 0 ? Math.round((value / total) * 100) : 0}%)`,
            name,
          ]}
          contentStyle={{
            fontSize: "0.72rem",
            borderRadius: "8px",
            border: "1px solid #fecaca",
            boxShadow: "0 4px 12px rgba(185,28,28,0.08)",
          }}
        />
      </PieChart>

      <div className={styles.donutCenter}>
        <span className={styles.donutCenterLabel}>{centerLabel}</span>
        <span className={styles.donutCenterSub}>{centerSub}</span>
      </div>
    </div>
  );
};

const EMPTY_DISTRIBUTION: HomeScoreDistribution = {
  bucket_0_4: 0,
  bucket_5_6: 0,
  bucket_7_8: 0,
  bucket_9_10: 0,
  globalAverage: null,
  evaluatedProjectCount: 0,
  totalProjectCount: 0,
};

const ProjectsAboveAverageSection: React.FC<{ distribution?: HomeScoreDistribution }> = ({ distribution }) => {
  const doc = distribution ?? EMPTY_DISTRIBUTION;
  const { totalCount, percentage } = getProjectsAboveAverage(doc);

  const buckets: ChartSegment[] = [
    {
      label: "0 – 4",
      value: doc.bucket_0_4,
      color: "#fecaca",
      textColor: "#fca5a5",
    }, // vermelho bem pálido
    {
      label: "5 – 6",
      value: doc.bucket_5_6,
      color: "#f87171",
      textColor: "#ef4444",
    }, // vermelho médio
    {
      label: "7 – 8",
      value: doc.bucket_7_8,
      color: "#dc2626",
      textColor: "#b91c1c",
    }, // vermelho forte
    {
      label: "9 – 10",
      value: doc.bucket_9_10,
      color: "#7f1d1d",
      textColor: "#450a0a",
    }, // bordô intenso
  ];

  return (
    <HomeCardSection
      header={{
        title: "Média das notas dos projetos",
        subtitle: "Projetos dos seus eventos por faixa de nota (0–10)",
      }}
      className={styles.card}
    >
      <div className={styles.content}>
        <div className={styles.chartRow}>
          <DonutChart
            segments={buckets}
            total={totalCount}
            centerLabel={`${percentage}%`}
            centerSub="acima da média"
          />

          <div className={styles.legend}>
            {buckets.map((b) => {
              const pct =
                totalCount > 0 ? Math.round((b.value / totalCount) * 100) : 0;
              return (
                <div key={b.label} className={styles.legendItem}>
                  <div className={styles.legendLeft}>
                    <span
                      className={styles.legendDot}
                      style={{ background: b.color }}
                    />
                    <span className={styles.legendLabel}>{b.label}</span>
                  </div>

                  <div className={styles.legendBar}>
                    <div
                      className={styles.legendBarFill}
                      style={{ width: `${pct}%`, background: b.color }}
                    />
                  </div>

                  <div className={styles.legendMeta}>
                    <span
                      className={styles.legendCount}
                      style={{ color: b.textColor }}
                    >
                      {b.value}
                    </span>
                    <span className={styles.legendPct}>{pct}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </HomeCardSection>
  );
};

export default ProjectsAboveAverageSection;
