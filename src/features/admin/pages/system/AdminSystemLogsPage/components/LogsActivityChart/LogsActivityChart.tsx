import React from "react";
import { Bar, BarChart, CartesianGrid, LabelList, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import type { TooltipProps } from "recharts";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import type { AdminLogSummary } from "@/features/admin/types/adminOperations.types";
import { LOG_LEVEL_CONFIG } from "@/features/admin/pages/system/AdminSystemLogsPage/constants/adminLogs.options";
import styles from "./LogsActivityChart.module.scss";

type Point = AdminLogSummary["series"][number] & { total: number };

// Erro embaixo, depois aviso e ação no topo.
const STACK = ["error", "warn", "info"] as const;

// "2026-10-28" → "ter 28/10" (meio-dia evita virar o dia por fuso)
const dayLabel = (date: string) => format(new Date(`${date}T12:00:00`), "EEE dd/MM", { locale: ptBR });
const shortDay = (date: string) => `${date.slice(8, 10)}/${date.slice(5, 7)}`;

const ChartTooltip: React.FC<TooltipProps<number, string>> = ({ active, payload }) => {
  const point = payload?.[0]?.payload as Point | undefined;
  if (!active || !point) return null;
  return (
    <div className={styles.tooltip}>
      {shortDay(point.date)} · {point.error} erros · {point.warn} avisos · {point.info} ações
    </div>
  );
};

const LogsActivityChart: React.FC<{ summary: AdminLogSummary }> = ({ summary }) => {
  const data: Point[] = summary.series.map((day) => ({ ...day, total: day.error + day.warn + day.info }));

  return (
    <DashboardCardSection
      header={{
        title: "Últimos 7 dias",
        subtitle: `Os registros ficam guardados por ${summary.retentionDays} dias e depois são apagados sozinhos.`,
      }}
    >
      <div className={styles.chart}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 8, bottom: 0, left: -20 }}>
            <CartesianGrid vertical={false} stroke="#eef2f7" />
            <XAxis dataKey="date" tickFormatter={dayLabel} tick={{ fontSize: 12, fill: "#64748b" }} tickLine={false} axisLine={false} />
            <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
            <Tooltip content={<FloatingChartTooltip content={<ChartTooltip />} />} cursor={{ fill: "rgba(59,130,246,0.06)" }} />
            <Legend verticalAlign="top" align="right" iconType="square" wrapperStyle={{ fontSize: 12, top: -8 }} />
            {STACK.map((level) => (
              <Bar key={level} dataKey={level} name={LOG_LEVEL_CONFIG[level].label} stackId="level" fill={LOG_LEVEL_CONFIG[level].bar} maxBarSize={56}>
                {level === "info" && <LabelList dataKey="total" position="top" fontSize={12} fill="#475569" />}
              </Bar>
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </DashboardCardSection>
  );
};

export default LogsActivityChart;
