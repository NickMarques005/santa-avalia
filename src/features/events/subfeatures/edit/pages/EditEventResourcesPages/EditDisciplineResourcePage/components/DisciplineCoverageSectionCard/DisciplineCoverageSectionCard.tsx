import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import { LuBookOpen } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback/EmptyStateFallback";
import { useDisciplineCoverage } from "../../hooks/useDisciplineCoverage";
import { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import styles from "./DisciplineCoverageSectionCard.module.scss";

interface DisciplineCoverageSectionCardProps {
  disciplines: EditDisciplineItem[];
}

interface CoverageTooltipProps {
  active?: boolean;
  payload?: { payload: { label: string; count: number; percentage: number } }[];
}

const CoverageTooltip: React.FC<CoverageTooltipProps> = ({
  active,
  payload,
}) => {
  if (!active || !payload?.length) return null;
  const { label, count, percentage } = payload[0].payload;

  return (
    <div className={styles.tooltip}>
      <span className={styles.tooltipLabel}>{label}</span>
      <span className={styles.tooltipValue}>
        {count} ({percentage}%)
      </span>
    </div>
  );
};

const DisciplineCoverageSectionCard: React.FC<
  DisciplineCoverageSectionCardProps
> = ({ disciplines }) => {
  const { segments, total } = useDisciplineCoverage(disciplines);
  const visibleSegments = segments.filter((s) => s.count > 0);

  const linkedCount = segments.find((s) => s.key === "linked")?.count ?? 0;
  const linkedPercentage =
    total > 0 ? Math.round((linkedCount / total) * 100) : 0;

  const chartData = [
    visibleSegments.reduce<Record<string, number | string>>(
      (row, segment) => {
        row[segment.key] = segment.count;
        return row;
      },
      { name: "disciplinas" },
    ),
  ];

  return (
    <PageSectionCard
      title="Cobertura das Disciplinas"
      headerRight={
        <span className={styles.percentageBadge}>{linkedPercentage}%</span>
      }
    >
      {total > 0 ? (
        <>
          <div className={styles.chartWrap}>
            <ResponsiveContainer width="100%" height={36}>
              <BarChart
                data={chartData}
                layout="vertical"
                barSize={20}
                margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
              >
                <XAxis type="number" hide domain={[0, total]} />
                <YAxis type="category" dataKey="name" hide />
                <Tooltip
                  cursor={{ fill: "transparent" }}
                  content={<FloatingChartTooltip content={({ active, payload: tooltipPayload }) => {
                    if (!active || !tooltipPayload?.length) return null;
                    const entry = tooltipPayload[tooltipPayload.length - 1];
                    const segment = segments.find(
                      (s) => s.key === entry.dataKey,
                    );
                    if (!segment) return null;
                    return (
                      <CoverageTooltip
                        active
                        payload={[
                          {
                            payload: {
                              label: segment.label,
                              count: segment.count,
                              percentage: segment.percentage,
                            },
                          },
                        ]}
                      />
                    );
                  }} />}
                />
                {visibleSegments.map((segment, index) => (
                  <Bar
                    key={segment.key}
                    dataKey={segment.key}
                    stackId="coverage"
                    radius={
                      index === 0
                        ? [8, 0, 0, 8]
                        : index === visibleSegments.length - 1
                          ? [0, 8, 8, 0]
                          : [0, 0, 0, 0]
                    }
                  >
                    <Cell fill={segment.color} />
                  </Bar>
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className={styles.legend}>
            {segments.map((segment) => (
              <div key={segment.key} className={styles.legendItem}>
                <span
                  className={styles.legendDot}
                  style={{ backgroundColor: segment.color }}
                />
                <span className={styles.legendLabel}>{segment.label}</span>
              </div>
            ))}
          </div>

          <span className={styles.totalLabel}>Total: {total} disciplinas</span>
        </>
      ) : (
        <EmptyStateFallback
          size="compact"
          icon={<LuBookOpen aria-hidden="true" />}
          title="Nenhuma disciplina"
          description="Nenhuma disciplina cadastrada ainda."
        />
      )}
    </PageSectionCard>
  );
};

export default DisciplineCoverageSectionCard;
