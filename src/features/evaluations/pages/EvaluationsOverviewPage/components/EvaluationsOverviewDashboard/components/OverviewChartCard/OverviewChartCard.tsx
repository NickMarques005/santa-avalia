import React, { useMemo, useState } from "react";
import clsx from "clsx";
import { LuLightbulb } from "react-icons/lu";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import styles from "./OverviewChartCard.module.scss";
import useBreakpointDown from "@/shared/hooks/ui/useBreakpointDown";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup";
import { formatBucketLabel, formatScore10 } from "@/features/evaluations/helpers/evaluationOverviewFormat.helpers";
import type { EvaluationOverviewChartResponse } from "@/features/evaluations/types/evaluation.overview.types";

type ChartTab = "activity" | "byEvent" | "scores";

const TAB_OPTIONS = [
  { value: "activity" as const, label: "Atividade" },
  { value: "byEvent" as const, label: "Por evento" },
  { value: "scores" as const, label: "Notas" },
];

const COMPLETED_COLOR = "#e11d48";
const CUMULATIVE_COLOR = "#9f0f2a";
const REMAINING_COLOR = "#fecdd3";
const SCORE_COLOR = "#7c6cf0";
const AXIS_TICK = { fontSize: 11, fill: "#6b7280" };
const AXIS_TICK_SMALL = { fontSize: 10, fill: "#6b7280" };
// Altura do gráfico por faixa de tela (o .chart do SCSS usa o mesmo mínimo).
const CHART_HEIGHT = { default: 250, tablet: 220, mobile: 190 } as const;

interface OverviewChartCardProps {
  chart: EvaluationOverviewChartResponse | undefined;
  isLoading: boolean;
  isError: boolean;
}

const Legend: React.FC<{ items: { color: string; label: string; line?: boolean }[] }> = ({ items }) => (
  <div className={styles.legend}>
    {items.map((item) => (
      <span key={item.label} className={styles.legendItem}>
        <span className={clsx(styles.swatch, item.line && styles.swatchLine)} style={{ background: item.color }} />
        {item.label}
      </span>
    ))}
  </div>
);

const OverviewChartCard: React.FC<OverviewChartCardProps> = ({ chart, isLoading, isError }) => {
  const [tab, setTab] = useState<ChartTab>("activity");
  const isTabletDown = useBreakpointDown("tablet");
  const isMobileLargeDown = useBreakpointDown("mobileLarge");
  const chartHeight = isMobileLargeDown ? CHART_HEIGHT.mobile : isTabletDown ? CHART_HEIGHT.tablet : CHART_HEIGHT.default;
  const axisTick = isMobileLargeDown ? AXIS_TICK_SMALL : AXIS_TICK;
  const eventLabelMax = isMobileLargeDown ? 11 : 18;

  const activityData = useMemo(
    () =>
      (chart?.activity ?? []).map((point, index, all) => ({
        label: formatBucketLabel(point.at, chart?.granularity ?? "day", index === all.length - 1),
        completed: point.completed,
        cumulative: point.cumulative,
      })),
    [chart],
  );
  const eventData = useMemo(
    () => (chart?.byEvent ?? []).map((bar) => ({ name: bar.name, completed: bar.completed, remaining: bar.total - bar.completed })),
    [chart],
  );
  const scoreData = useMemo(
    () => (chart?.scores.buckets ?? []).map((bucket) => ({ label: `${bucket.from / 10}–${bucket.to / 10}`, count: bucket.count })),
    [chart],
  );

  const isEmpty =
    tab === "activity"
      ? !activityData.some((point) => point.completed > 0)
      : tab === "byEvent"
        ? eventData.length === 0
        : !scoreData.some((bucket) => bucket.count > 0);

  const emptyText = {
    activity: "Nenhuma avaliação concluída no período.",
    byEvent: "Nenhum evento com atividade no período.",
    scores: "Nenhuma nota registrada no período.",
  }[tab];

  const renderChart = () => {
    if (tab === "activity") {
      return (
        <ComposedChart data={activityData} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
          <CartesianGrid vertical={false} stroke="#eef0f3" />
          <XAxis dataKey="label" tick={axisTick} tickLine={false} axisLine={false} minTickGap={18} />
          <YAxis tick={axisTick} tickLine={false} axisLine={false} allowDecimals={false} />
          <Tooltip content={<FloatingChartTooltip />}
            cursor={{ fill: "rgba(225, 29, 72, 0.06)" }}
            formatter={(value, name) => [value, name === "completed" ? "Avaliações concluídas" : "Acumulado"]}
          />
          <Bar dataKey="completed" fill={COMPLETED_COLOR} fillOpacity={0.65} radius={[3, 3, 0, 0]} maxBarSize={18} />
          <Line type="monotone" dataKey="cumulative" stroke={CUMULATIVE_COLOR} strokeWidth={2} dot={false} />
        </ComposedChart>
      );
    }

    if (tab === "byEvent") {
      return (
        <BarChart data={eventData} layout="vertical" margin={{ top: 4, right: 12, bottom: 0, left: 0 }}>
          <CartesianGrid horizontal={false} stroke="#eef0f3" />
          <XAxis type="number" tick={axisTick} tickLine={false} axisLine={false} allowDecimals={false} />
          <YAxis
            type="category"
            dataKey="name"
            width={isMobileLargeDown ? 84 : 130}
            tick={axisTick}
            tickLine={false}
            axisLine={false}
            tickFormatter={(name: string) => (name.length > eventLabelMax ? `${name.slice(0, eventLabelMax - 1)}…` : name)}
          />
          <Tooltip content={<FloatingChartTooltip />}
            cursor={{ fill: "rgba(225, 29, 72, 0.06)" }}
            formatter={(value, name) => [value, name === "completed" ? "Concluídas" : "Pendentes"]}
          />
          <Bar dataKey="completed" stackId="total" fill={COMPLETED_COLOR} maxBarSize={16} />
          <Bar dataKey="remaining" stackId="total" fill={REMAINING_COLOR} radius={[0, 3, 3, 0]} maxBarSize={16} />
        </BarChart>
      );
    }

    return (
      <BarChart data={scoreData} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
        <CartesianGrid vertical={false} stroke="#eef0f3" />
        <XAxis dataKey="label" tick={axisTick} tickLine={false} axisLine={false} />
        <YAxis tick={axisTick} tickLine={false} axisLine={false} allowDecimals={false} />
        <Tooltip content={<FloatingChartTooltip />} cursor={{ fill: "rgba(124, 108, 240, 0.08)" }} formatter={(value) => [value, "Avaliações"]} labelFormatter={(label) => `Nota ${label}`} />
        <Bar dataKey="count" fill={SCORE_COLOR} radius={[3, 3, 0, 0]} maxBarSize={28} />
      </BarChart>
    );
  };

  const legend =
    tab === "activity"
      ? [
          { color: COMPLETED_COLOR, label: "Avaliações concluídas" },
          { color: CUMULATIVE_COLOR, label: "Acumulado", line: true },
        ]
      : tab === "byEvent"
        ? [
            { color: COMPLETED_COLOR, label: "Concluídas" },
            { color: REMAINING_COLOR, label: "Pendentes" },
          ]
        : [{ color: SCORE_COLOR, label: chart?.scores.average != null ? `Média ${formatScore10(chart.scores.average)}` : "Avaliações por nota" }];

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <ToggleGroup options={TAB_OPTIONS} value={tab} onChange={setTab} />
        <Legend items={legend} />
      </div>

      <div className={styles.chart} aria-busy={isLoading}>
        {isError ? (
          <p className={styles.hint}>Não foi possível carregar o gráfico.</p>
        ) : isLoading && !chart ? (
          <p className={styles.hint}>Carregando…</p>
        ) : isEmpty ? (
          <p className={styles.hint}>{emptyText}</p>
        ) : (
          <ResponsiveContainer width="100%" height={chartHeight}>
            {renderChart()}
          </ResponsiveContainer>
        )}
      </div>

      {chart && chart.insights.length > 0 && (
        <ul className={styles.insights}>
          {chart.insights.map((insight) => (
            <li key={insight.id} className={clsx(styles.insight, styles[`insight_${insight.severity}`])}>
              <LuLightbulb size={16} aria-hidden="true" />
              <span>{insight.message}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default OverviewChartCard;
