import React from "react";
import styles from "./ReportsOverviewLayout.module.scss";
import ReportsToolbar from "../components/toolbar/ReportsToolbar";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import MobileReportsList from "../components/list/MobileReportsList";
import ReportsGrid from "../components/grid/ReportsGrid";
import { mockReports } from "@/shared/mocks/reportMockData";

const ReportsOverviewLayout: React.FC = () => {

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

export default ReportsOverviewLayout;