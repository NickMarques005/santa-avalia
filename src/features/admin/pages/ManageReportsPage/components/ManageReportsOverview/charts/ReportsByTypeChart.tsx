import React from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import type { ReportType } from "@/features/reports/types/report.types";
import type { AdminReportStats } from "@/features/admin/types/adminReport.types";
import styles from "../ManageReportsOverview.module.scss";

const TYPES = Object.keys(TYPE_CONFIG) as ReportType[];

// Donut "Por tipo" — as 4 cores vêm do TYPE_CONFIG (as mesmas dos badges).
const ReportsByTypeChart: React.FC<{ byType: AdminReportStats["byType"] }> = ({ byType }) => {
  const data = TYPES.map((type) => ({
    type,
    name: TYPE_CONFIG[type].label,
    value: byType[type] ?? 0,
    color: TYPE_CONFIG[type].accent,
  }));
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <DashboardCardSection header={{ title: "Por tipo" }} className={styles.chartCard}>
      {total === 0 ? (
        <p className={styles.chartEmpty}>Sem relatórios ainda.</p>
      ) : (
        <div className={styles.donutLayout}>
          <div className={styles.donutWrapper}>
            <ResponsiveContainer width={170} height={170}>
              <PieChart>
                <Pie
                  data={data.filter((d) => d.value > 0)}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={76}
                  paddingAngle={3}
                  startAngle={90}
                  endAngle={-270}
                  strokeWidth={0}
                >
                  {data
                    .filter((d) => d.value > 0)
                    .map((d) => (
                      <Cell key={d.type} fill={d.color} stroke="none" />
                    ))}
                </Pie>
                <Tooltip content={<FloatingChartTooltip />} cursor={false} />
              </PieChart>
            </ResponsiveContainer>
            <div className={styles.donutCenter}>
              <span className={styles.donutTotal}>{total}</span>
            </div>
          </div>

          <ul className={styles.legend}>
            {data.map((d) => {
              const Icon = TYPE_CONFIG[d.type].icon;
              return (
                <li key={d.type} className={styles.legendItem}>
                  <span className={styles.legendIcon} style={{ color: d.color, background: `rgba(${TYPE_CONFIG[d.type].accentRgb},0.1)` }}>
                    <Icon size={14} />
                  </span>
                  <span className={styles.legendName}>{d.name}</span>
                  <span className={styles.legendValue}>{d.value}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </DashboardCardSection>
  );
};

export default ReportsByTypeChart;
