import React from "react";
import { SystemLog } from "@/shared/types/features/logs/log.types";
import { ReportItem } from "@/shared/types/features/report/report.types";
import DashboardGrid from "@/shared/components/layout/dashboard/DashboardGrid";
import DashboardGridItem from "@/shared/components/layout/dashboard/DashboardGridItem";
import AdminReportsSection from "../../sections/AdminReportsSection";
import AlertLogsSection from "../../sections/AlertLogsSection";
import ReportsOverviewSection from "../../sections/ReportsOverviewSection";
import SystemOverviewSection from "../../sections/SystemOverviewSection";
import styles from "./AdminInsightsWrapperSection.module.scss";

// ─── Types ───────────────────────────────────────────────────────────────────

type ReportAction = "view" | "download" | "delete";

interface AdminInsightsWrapperSectionProps {
  logs: SystemLog[];
  reports: ReportItem[];
  onViewAllLogs?: () => void;
  onReportAction?: (value: ReportAction, report: ReportItem) => void;
}

// ─── Component ───────────────────────────────────────────────────────────────

const AdminInsightsWrapperSection: React.FC<
  AdminInsightsWrapperSectionProps
> = ({ logs, reports, onViewAllLogs, onReportAction }) => {
  return (
    <DashboardGrid columns="1fr 0.8fr" gap="md" className={styles.outerGrid}>
      {/* Coluna esquerda: Relatórios */}
      <DashboardGrid rows="auto 1fr" gap="sm" className={styles.col}>
        <DashboardGridItem>
          <ReportsOverviewSection />
        </DashboardGridItem>
        <DashboardGridItem className={styles.stretchItem}>
          <AdminReportsSection reports={reports} onAction={onReportAction} />
        </DashboardGridItem>
      </DashboardGrid>

      {/* Coluna direita: Alertas + Sistema */}
      <DashboardGrid rows="1fr auto" gap="sm" className={styles.col}>
        <DashboardGridItem className={styles.stretchItem}>
          <AlertLogsSection logs={logs} onViewAll={onViewAllLogs} />
        </DashboardGridItem>
        <DashboardGridItem>
          <SystemOverviewSection />
        </DashboardGridItem>
      </DashboardGrid>
    </DashboardGrid>
  );
};

export default AdminInsightsWrapperSection;
