import React, { useMemo } from "react";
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
import { LuFileText } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback/EmptyStateFallback";
import { FormStatusCounts } from "../../hooks/useFormStatusCounts";
import styles from "./FormStatusSectionCard.module.scss";

interface FormStatusSectionCardProps {
  counts: FormStatusCounts;
}

const STATUS_CONFIG = {
  published: { label: "Publicados", color: "#22c55e" },
  draft: { label: "Rascunhos", color: "#f59e0b" },
  archived: { label: "Arquivados", color: "#d4d4d8" },
  closed: { label: "Encerrados", color: "#64748b" },
} as const;

interface StatusTooltipProps {
  active?: boolean;
  payload?: { payload: { label: string; count: number; percentage: number } }[];
}

const StatusTooltip: React.FC<StatusTooltipProps> = ({ active, payload }) => {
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

// Substitui "Dicas Rápidas" da referência visual — um card estático sem
// dado real agrega menos do que uma leitura de estado dos formulários do
// evento. Mesma linguagem visual (BarChart stacked) já usada em Checklist
// de Publicação e Cobertura de Disciplinas, mantendo consistência entre
// as páginas de recursos.
const FormStatusSectionCard: React.FC<FormStatusSectionCardProps> = ({
  counts,
}) => {
  const total = counts.total;

  const segments = useMemo(() => {
    return (Object.keys(STATUS_CONFIG) as (keyof typeof STATUS_CONFIG)[]).map(
      (key) => ({
        key,
        label: STATUS_CONFIG[key].label,
        color: STATUS_CONFIG[key].color,
        count: counts[key],
        percentage: total > 0 ? Math.round((counts[key] / total) * 100) : 0,
      }),
    );
  }, [counts, total]);

  const visibleSegments = segments.filter((s) => s.count > 0);
  const publishedPercentage =
    segments.find((s) => s.key === "published")?.percentage ?? 0;

  const chartData = [
    visibleSegments.reduce<Record<string, number | string>>(
      (row, segment) => {
        row[segment.key] = segment.count;
        return row;
      },
      { name: "formularios" },
    ),
  ];

  return (
    <PageSectionCard
      title="Status dos Formulários"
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
                    const segment = segments.find(
                      (s) => s.key === entry.dataKey,
                    );
                    if (!segment) return null;
                    return (
                      <StatusTooltip active payload={[{ payload: segment }]} />
                    );
                  }} />}
                />
                {visibleSegments.map((segment, index) => (
                  <Bar
                    key={segment.key}
                    dataKey={segment.key}
                    stackId="formStatus"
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

          <span className={styles.totalLabel}>Total: {total} formulários</span>
        </>
      ) : (
        <EmptyStateFallback
          size="compact"
          icon={<LuFileText aria-hidden="true" />}
          title="Nenhum formulário"
          description="Nenhum formulário cadastrado ainda."
        />
      )}
    </PageSectionCard>
  );
};

export default FormStatusSectionCard;
