import React from "react";
import {
  RadialBarChart,
  RadialBar,
  Tooltip,
  ResponsiveContainer,
  PolarAngleAxis,
} from "recharts";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import { useDisciplineDistribution } from "../../hooks/useDisciplineDistribution";
import { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";
import styles from "./DisciplineDistributionSectionCard.module.scss";

interface DisciplineDistributionSectionCardProps {
  projects: EditProjectItem[];
}

const MAX_RADIAL_ITEMS = 6;

interface RadialTooltipPayloadItem {
  payload: { name: string; count: number; percentage: number; fill: string };
}

const RadialTooltip: React.FC<{
  active?: boolean;
  payload?: RadialTooltipPayloadItem[];
}> = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, count, percentage } = payload[0].payload;

  return (
    <div className={styles.tooltip}>
      <span className={styles.tooltipLabel}>{name}</span>
      <span className={styles.tooltipValue}>
        {count} ({percentage}%)
      </span>
    </div>
  );
};

const DisciplineDistributionSectionCard: React.FC<
  DisciplineDistributionSectionCardProps
> = ({ projects }) => {
  const distribution = useDisciplineDistribution(projects);
  const total = projects.length;

  const radialItems = distribution.slice(0, MAX_RADIAL_ITEMS);
  const restItems = distribution.slice(MAX_RADIAL_ITEMS);
  const restCount = restItems.reduce((sum, item) => sum + item.count, 0);
  const restPercentage = total > 0 ? Math.round((restCount / total) * 100) : 0;

  // recharts RadialBar espera cada item já como uma "trilha" própria — maior
  // valor primeiro para o anel mais externo ser o mais significativo.
  const chartData = radialItems.map((item) => ({
    name: item.name,
    count: item.count,
    percentage: item.percentage,
    fill: item.color,
  }));

  return (
    <PageSectionCard
      title="Distribuição por Disciplina"
      headerRight={
        distribution.length > 0 ? (
          <span className={styles.countBadge}>{distribution.length}</span>
        ) : undefined
      }
    >
      {distribution.length > 0 ? (
        <>
          <div className={styles.chartWrap}>
            <ResponsiveContainer width="100%" height={180}>
              <RadialBarChart
                data={chartData}
                innerRadius="30%"
                outerRadius="100%"
                startAngle={90}
                endAngle={-270}
                barCategoryGap={4}
              >
                <PolarAngleAxis
                  type="number"
                  domain={[0, total]}
                  angleAxisId={0}
                  tick={false}
                />
                <RadialBar background dataKey="count" cornerRadius={6} />
                <Tooltip content={<RadialTooltip />} />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>

          <div className={styles.legend}>
            {radialItems.map((item) => (
              <div key={item.disciplineId} className={styles.legendItem}>
                <span
                  className={styles.legendDot}
                  style={{ backgroundColor: item.color }}
                />
                <span className={styles.legendLabel}>{item.name}</span>
                <span className={styles.legendValue}>
                  {item.count} ({item.percentage}%)
                </span>
              </div>
            ))}

            {restItems.length > 0 && (
              <div className={styles.legendItem}>
                <span
                  className={styles.legendDot}
                  style={{ backgroundColor: "#d4d4d8" }}
                />
                <span className={styles.legendLabel}>
                  +{restItems.length} outras
                </span>
                <span className={styles.legendValue}>
                  {restCount} ({restPercentage}%)
                </span>
              </div>
            )}
          </div>

          <span className={styles.totalLabel}>Total: {total} projetos</span>
        </>
      ) : (
        <p className={styles.emptyText}>Nenhuma disciplina cadastrada ainda.</p>
      )}
    </PageSectionCard>
  );
};

export default DisciplineDistributionSectionCard;