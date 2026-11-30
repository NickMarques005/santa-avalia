import React, { useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import { LuChartPie } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback/EmptyStateFallback";
import {
  ResourceCompositionEntry,
  ResourceKind,
} from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import styles from "./EventResourceCompositionSectionCard.module.scss";

interface EventResourceCompositionSectionCardProps {
  data: ResourceCompositionEntry[];
}

const KIND_META: Record<ResourceKind, { label: string; color: string }> = {
  project: { label: "Projetos", color: "#7f1d1d" },
  discipline: { label: "Disciplinas", color: "#b91c1c" },
  form: { label: "Forms", color: "#ef4444" },
  evaluation: { label: "Avaliações", color: "#f87171" },
  report: { label: "Relatórios", color: "#fca5a5" },
};

const EventResourceCompositionSectionCard: React.FC<
  EventResourceCompositionSectionCardProps
> = ({ data }) => {
  const chartData = useMemo(
    () =>
      data
        .filter((d) => d.count > 0)
        .map((d) => ({ ...d, ...KIND_META[d.kind] })),
    [data],
  );

  const total = chartData.reduce((sum, d) => sum + d.count, 0);

  if (total === 0) {
    return (
      <PageSectionCard title="Composição dos recursos">
        <EmptyStateFallback
          size="small"
          icon={<LuChartPie aria-hidden="true" />}
          title="Nada para compor ainda"
          description="Nenhum recurso cadastrado ainda."
        />
      </PageSectionCard>
    );
  }

  return (
    <PageSectionCard title="Composição dos recursos">
      <div className={styles.chartContainer}>
        <div className={styles.donutWrap}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius="64%"
                outerRadius="100%"
                paddingAngle={2}
                dataKey="count"
                strokeWidth={0}
              >
                {chartData.map((entry) => (
                  <Cell key={entry.kind} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<FloatingChartTooltip />}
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

        <div className={styles.legend}>
          {chartData.map((entry) => (
            <div key={entry.kind} className={styles.legendItem}>
              <span
                className={styles.legendDot}
                style={{ background: entry.color }}
              />
              <span className={styles.legendLabel}>{entry.label}</span>
              <span className={styles.legendValue}>{entry.count}</span>
            </div>
          ))}
        </div>
      </div>
    </PageSectionCard>
  );
};

export default EventResourceCompositionSectionCard;
