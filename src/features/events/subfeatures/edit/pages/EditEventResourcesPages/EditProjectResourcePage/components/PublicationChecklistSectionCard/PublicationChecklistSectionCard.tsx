import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell, ResponsiveContainer } from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import { LuClipboardCheck } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback/EmptyStateFallback";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import { isEventLiveStatus } from "@/features/events/helpers/resourceLockReasons.helper";
import { usePublicationChecklist } from "../../hooks/usePublicationChecklist";
import { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import styles from "./PublicationChecklistSectionCard.module.scss";

interface PublicationChecklistSectionCardProps {
  projects: EditProjectItem[];
  // Evento já publicado: rascunho não participa da avaliação e, em andamento, publicado não volta a rascunho.
  isEventPublished?: boolean;
  eventStatus?: string | null;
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
> = ({ projects, isEventPublished = false, eventStatus }) => {
  const { segments, total } = usePublicationChecklist(projects);
  const draftCount = segments.find((s) => s.key === "draft")?.count ?? 0;
  const isLive = isEventLiveStatus(eventStatus);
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
                  content={<FloatingChartTooltip content={({ active, payload: tooltipPayload }) => {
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
                  }} />}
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

          {isEventPublished && draftCount > 0 && (
            <AlertMessage dismissible={false}
              variant="warning"
              title={draftCount === 1 ? "1 projeto em rascunho" : `${draftCount} projetos em rascunho`}
              description={
                isLive
                  ? "Projetos em rascunho não são avaliados. Ao publicar um, as avaliações dele são criadas na hora (com sessões designadas, coloque os vínculos numa sessão antes)."
                  : "Projetos em rascunho não são avaliados. Publique-os antes do início para entrarem na avaliação."
              }
              compact
              className={styles.alert}
            />
          )}
          {isLive && (
            <AlertMessage dismissible={false}
              variant="info"
              title="Evento em andamento"
              description="Projetos publicados não podem ser despublicados. Para tirar um projeto do evento, use “Retirar do evento” no detalhe do projeto (organizador)."
              compact
              className={styles.alert}
            />
          )}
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