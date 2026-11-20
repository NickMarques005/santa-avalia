import React from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import type { AdminReportSeriesPoint } from "@/features/admin/types/adminReport.types";
import styles from "../ManageReportsOverview.module.scss";

// Mesmas 3 origens dos badges: manual (azul), agendado (roxo) e automático (verde-água).
const SERIES = [
  { key: "manual", label: "Manual", color: "#60a5fa" },
  { key: "scheduled", label: "Agendado", color: "#8b5cf6" },
  { key: "auto", label: "Automático", color: "#14b8a6" },
] as const;

// "2026-10-17" → "17/10"
const dayLabel = (date: string) => `${date.slice(8, 10)}/${date.slice(5, 7)}`;

const ReportsGenerationChart: React.FC<{ series: AdminReportSeriesPoint[] }> = ({ series }) => {
  const hasData = series.some((p) => p.manual + p.scheduled + p.auto > 0);

  return (
    <DashboardCardSection header={{ title: "Geração nos últimos 30 dias" }} className={styles.chartCard}>
      {!hasData ? (
        <p className={styles.chartEmpty}>Nenhum relatório gerado neste período.</p>
      ) : (
        <div className={styles.barChart}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={series} margin={{ top: 8, right: 8, bottom: 0, left: -20 }}>
              <CartesianGrid vertical={false} stroke="#eef2f7" />
              <XAxis dataKey="date" tickFormatter={dayLabel} tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} interval={6} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
              <Tooltip content={<FloatingChartTooltip />} labelFormatter={(label) => dayLabel(String(label))} cursor={{ fill: "rgba(59,130,246,0.06)" }} />
              <Legend iconType="square" wrapperStyle={{ fontSize: 12 }} />
              {SERIES.map((s) => (
                <Bar key={s.key} dataKey={s.key} name={s.label} stackId="origin" fill={s.color} maxBarSize={14} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </DashboardCardSection>
  );
};

export default ReportsGenerationChart;
