import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell, ResponsiveContainer } from "recharts";
import { LuClipboardCheck } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback/EmptyStateFallback";
import { usePublicationChecklist } from "../../hooks/usePublicationChecklist";
import { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";
import styles from "./PublicationChecklistSectionCard.module.scss";

interface PublicationChecklistSectionCardProps {
  projects: EditProjectItem[];
}

interface ChecklistTooltipProps {
  active?: boolean;
  payload?: { payload: { label: string; count: number; percentage: number } }[];
}

const ChecklistTooltip: React.FC<ChecklistTooltipProps> = ({ active, payload }) => {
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

const PublicationChecklistSectionCard: React.FC<
  PublicationChecklistSectionCardProps
> = ({ projects }) => {
  const { segments, total } = usePublicationChecklist(projects);
  const visibleSegments = segments.filter((segment) => segment.count > 0);

  const publishedCount = segments.find((s) => s.key === "published")?.count ?? 0;
  const publishedPercentage =
    total > 0 ? Math.round((publishedCount / total) * 100) : 0;

  // Uma única "linha" (categoria y) com cada status como uma série empilhada
  // — é o dado no formato que o recharts BarChart espera para stacked bar.
  const chartData = [
    visibleSegments.reduce<Record<string, number | string>>(
      (row, segment) => {
        row[segment.key] = segment.count;
        return row;
      },
      { name: "projetos" },
    ),
  ];

  return (
    <PageSectionCard
      title="Checklist de Publicação"
      headerRight={
        <span className={styles.percentageBadge}>{publishedPercentage}%</span>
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
                  content={({ active, payload: tooltipPayload }) => {
                    if (!active || !tooltipPayload?.length) return null;
                    const entry = tooltipPayload[tooltipPayload.length - 1];
                    const segment = segments.find((s) => s.key === entry.dataKey);
                    if (!segment) return null;
                    return (
                      <ChecklistTooltip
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
                  }}
                />
                {visibleSegments.map((segment, index) => (
                  <Bar
                    key={segment.key}
                    dataKey={segment.key}
                    stackId="publication"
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

          <span className={styles.totalLabel}>Total: {total} projetos</span>
        </>
      ) : (
        <EmptyStateFallback
          icon={<LuClipboardCheck aria-hidden="true" />}
          title="Nenhum projeto"
          size="small"
          description="Nenhum projeto cadastrado ainda."
        />
      )}
    </PageSectionCard>
  );
};

export default PublicationChecklistSectionCard;