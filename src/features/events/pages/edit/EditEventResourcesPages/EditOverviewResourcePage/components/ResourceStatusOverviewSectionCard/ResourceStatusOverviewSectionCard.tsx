import React, { useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import styles from "./ResourceStatusOverviewSectionCard.module.scss";
import { ProjectStatus } from "@/features/projects/types/project.types";

interface ResourceStatusOverviewSectionCardProps {
  data: { status: ProjectStatus; count: number }[];
}

const STATUS_META: Record<
  ProjectStatus,
  { label: string; color: string; order: number }
> = {
  not_presented: { label: "Não apresentados", color: "#fecaca", order: 0 },
  scheduled: { label: "Agendados", color: "#fca5a5", order: 1 },
  incomplete: { label: "Incompletos", color: "#f87171", order: 2 },
  in_progress: { label: "Em andamento", color: "#ef4444", order: 3 },
  presented: { label: "Apresentados", color: "#7f1d1d", order: 4 },
};

const ResourceStatusOverviewSectionCard: React.FC<ResourceStatusOverviewSectionCardProps> = ({
  data,
}) => {
  const chartData = useMemo(
    () =>
      [...data]
        .filter((d) => d.count > 0)
        .sort(
          (a, b) => STATUS_META[b.status].order - STATUS_META[a.status].order,
        )
        .map((d) => ({ ...d, ...STATUS_META[d.status] })),
    [data],
  );

  const total = chartData.reduce((sum, d) => sum + d.count, 0);

  if (total === 0) {
    return (
      <PageSectionCard title="Visão geral por status">
        <p className={styles.emptyText}>Nenhum projeto publicado ainda.</p>
      </PageSectionCard>
    );
  }

  return (
    <PageSectionCard title="Visão geral por status">
      <div className={styles.chartContainer}>
        <div className={styles.legend}>
          {chartData.map((entry) => (
            <div key={entry.status} className={styles.legendItem}>
              <span
                className={styles.legendDot}
                style={{ background: entry.color }}
              />
              <span className={styles.legendLabel}>{entry.label}</span>
              <span className={styles.legendValue}>{entry.count}</span>
              <span className={styles.legendPct}>
                {Math.round((entry.count / total) * 100)}%
              </span>
            </div>
          ))}
        </div>

        <div className={styles.donutWrap}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius="66%"
                outerRadius="100%"
                paddingAngle={2}
                dataKey="count"
                startAngle={90}
                endAngle={-270}
                strokeWidth={0}
              >
                {chartData.map((entry) => (
                  <Cell key={entry.status} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number, _name: string, item) => [
                  `${value} (${Math.round((value / total) * 100)}%)`,
                  item.payload.label,
                ]}
                contentStyle={{
                  fontSize: "0.8125rem",
                  borderRadius: "10px",
                  border: "1px solid #f0f0f0",
                  boxShadow: "0 8px 20px rgba(17,17,17,0.08)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className={styles.donutCenter}>
            <strong>{total}</strong>
            <span>Total</span>
          </div>
        </div>
      </div>
    </PageSectionCard>
  );
};

export default ResourceStatusOverviewSectionCard;
