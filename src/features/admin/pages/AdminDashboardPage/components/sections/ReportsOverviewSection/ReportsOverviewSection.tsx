import React from "react";
import { MdArrowOutward } from "react-icons/md";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import { ReportOverviewData } from "@/features/reports/types/report-overview.types";
import type { ReportType } from "@/features/reports/types/report.types";
import { useGetAdminReportsOverview } from "@/features/admin/services/dashboard/adminDashboard.api";
import styles from "./ReportsOverviewSection.module.scss";
import ReportTypeCard from "./components/ReportTypeCard";

// Ordem dos cards: Evento fica ao lado de Apresentação (as duas "visões gerais") na última linha.
const DISPLAY_ORDER: ReportType[] = ["evaluation", "project", "comparative", "event", "presentation"];

const ReportsOverviewSection: React.FC = () => {
  const { data: response } = useGetAdminReportsOverview();
  const data: ReportOverviewData = response?.data ?? { total: 0, totalExported: 0, counts: [] };
  const counts = [...data.counts].sort((a, b) => DISPLAY_ORDER.indexOf(a.type) - DISPLAY_ORDER.indexOf(b.type));

  return (
    <DashboardCardSection
      header={{
        title: "Relatórios",
        subtitle: `${data.total} gerados · ${data.totalExported} exportados`,
        actionSlot: (
          <ButtonLink
            to={CompleteAdminPaths.MANAGE_REPORTS}
            variant="outline"
            scheme="admin"
            size="sm"
          >
            Gerenciar <MdArrowOutward />
          </ButtonLink>
        ),
      }}
      className={styles.customCard}
    >
      <div className={styles.grid}>
        {counts.map((item) => (
          <ReportTypeCard key={item.type} item={item} />
        ))}
      </div>
    </DashboardCardSection>
  );
};

export default ReportsOverviewSection;