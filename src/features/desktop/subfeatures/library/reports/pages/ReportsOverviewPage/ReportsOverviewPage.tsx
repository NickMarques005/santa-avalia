import React from "react";
import styles from "./ReportsOverviewPage.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { mockReports } from "@/shared/mocks/reportMockData";
import ReportsToolbar from "./components/ReportsToolbar";
import MobileReportsList from "./components/MobileReportsList";
import ReportsGrid from "./components/ReportsGrid";

const ReportsOverviewPage: React.FC = () => {
  const { handleSearch, onSearchChange, search } = useSearchInput();
  const { isMobileLargeDown } = useResponsive();
  const reports = mockReports;

  return (
    <div className={styles.view}>
      <ReportsToolbar
        search={search}
        onSearch={handleSearch}
        onSearchChange={onSearchChange}
      />
      {isMobileLargeDown ? (
        <MobileReportsList reports={reports} />
      ) : (
        <ReportsGrid reports={reports} />
      )}
    </div>
  );
};

export default ReportsOverviewPage;
