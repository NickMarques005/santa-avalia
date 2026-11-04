import React from "react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import {
  LuFileText,
  LuHardDrive,
  LuTrendingUp,
  LuTriangleAlert,
} from "react-icons/lu";
import clsx from "clsx";
import type { IconType } from "react-icons";
import type { AdminReportStats } from "@/features/admin/types/adminReport.types";
import { formatStorageSize } from "@/features/reports/helpers/formatStorageSize";
import ReportsByTypeChart from "./charts/ReportsByTypeChart";
import ReportsGenerationChart from "./charts/ReportsGenerationChart";
import styles from "./ManageReportsOverview.module.scss";

interface KpiCardProps {
  icon: IconType;
  label: string;
  value: React.ReactNode;
  note?: string;
  tone?: "blue" | "red";
  children?: React.ReactNode;
}

const KpiCard: React.FC<KpiCardProps> = ({ icon: Icon, label, value, note, tone = "blue", children }) => (
  <div className={clsx(styles.kpi, tone === "red" && styles.kpiRed)}>
    <div className={styles.kpiIcon}>
      <Icon size={20} />
    </div>
    <div className={styles.kpiBody}>
      <span className={styles.kpiLabel}>{label}</span>
      <span className={styles.kpiValue}>{value}</span>
      {note && <span className={styles.kpiNote}>{note}</span>}
    </div>
    {children}
  </div>
);

interface ManageReportsOverviewProps {
  stats?: AdminReportStats;
  isLoading?: boolean;
}

// 4 KPIs + 2 gráficos (tipo e geração nos últimos 30 dias), soltos na página.
const ManageReportsOverview: React.FC<ManageReportsOverviewProps> = ({ stats, isLoading = false }) => {
  const sparkline = (stats?.last30d.series ?? []).map((p) => ({
    date: p.date,
    total: p.manual + p.scheduled + p.auto,
  }));

  if (isLoading || !stats) {
    return (
      <div className={styles.skeletonGrid} aria-busy="true">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className={styles.skeleton} />
        ))}
      </div>
    );
  }

  return (
    <section className={styles.overview} aria-label="Visão geral dos relatórios">
      <div className={styles.kpis}>
        <KpiCard icon={LuFileText} label="Total de relatórios" value={stats.total} />
        <KpiCard
          icon={LuHardDrive}
          label="Armazenamento"
          value={formatStorageSize(stats.storageKb)}
          note={`${formatStorageSize(stats.trash.sizeKb)} na lixeira`}
        />
        <KpiCard icon={LuTrendingUp} label="Gerados nos últimos 30 dias" value={stats.last30d.total}>
          <div className={styles.sparkline} aria-hidden>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sparkline} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="reportsSpark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="total" stroke="#3b82f6" strokeWidth={2} fill="url(#reportsSpark)" dot={false} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </KpiCard>
        <KpiCard
          icon={LuTriangleAlert}
          tone={stats.attention > 0 ? "red" : "blue"}
          label="Precisam de atenção"
          value={stats.attention}
          note={`${stats.failed} falha${stats.failed === 1 ? "" : "s"} · ${stats.stuck} travado${stats.stuck === 1 ? "" : "s"}`}
        />
      </div>

      <div className={styles.charts}>
        <ReportsByTypeChart byType={stats.byType} />
        <ReportsGenerationChart series={stats.last30d.series} />
      </div>
    </section>
  );
};

export default ManageReportsOverview;
