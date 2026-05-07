import React from "react";
import { MdArrowOutward } from "react-icons/md";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import { ReportOverviewData } from "@/shared/types/features/report/report-overview.types";
import { mockReportOverviewData } from "@/shared/mocks/adminReportOverviewMockData";
import styles from "./ReportsOverviewSection.module.scss";
import ReportTypeCard from "./components/ReportTypeCard";

const ReportsOverviewSection: React.FC = () => {
  const data: ReportOverviewData = mockReportOverviewData;

  return (
    <DashboardCardSection
      header={{
        title: "Relatórios",
        subtitle: `${data.total} gerados · ${data.totalExported} exportados`,
        actionSlot: (
          <ButtonLink
            href={CompleteAdminPaths.EVALUATION_REPORTS}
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
        {data.counts.map((item) => (
          <ReportTypeCard key={item.type} item={item} />
        ))}
      </div>
    </DashboardCardSection>
  );
};

export default ReportsOverviewSection;