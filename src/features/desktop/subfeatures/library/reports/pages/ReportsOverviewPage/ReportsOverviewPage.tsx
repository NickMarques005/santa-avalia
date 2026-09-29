import React, { useCallback, useEffect, useState } from "react";
import { FaChartSimple } from "react-icons/fa6";
import styles from "./ReportsOverviewPage.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import Button from "@/shared/components/controls/toggle/button/Button";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import useListReports from "@/features/reports/services/useListReports.api";
import useReportActions from "@/features/reports/hooks/useReportActions";
import { buildReportMenuOptions } from "@/features/reports/helpers/buildReportMenuOptions";
import ReportShareLinkFloatingPanel from "@/features/reports/components/ReportShareLinkFloatingPanel";
import type { ReportItem } from "@/features/reports/types/report.types";
import ReportsToolbar, { type ReportSortValue, type ReportTypeFilter } from "./components/ReportsToolbar";
import MobileReportsList from "./components/MobileReportsList";
import ReportsGrid from "./components/ReportsGrid";

const PAGE_SIZE = 12;

const ReportsOverviewPage: React.FC = () => {
  const { handleSearch, onSearchChange, search, debouncedSearch } = useSearchInput();
  const { isMobileLargeDown } = useResponsive();
  const { navigateTo } = useNavigationHelper();
  const [selectedType, setSelectedType] = useState<ReportTypeFilter>("all");
  const [selectedSort, setSelectedSort] = useState<ReportSortValue>("date_desc");
  const [page, setPage] = useState(1);

  const searchTerm = debouncedSearch.trim();

  // Qualquer mudança de filtro volta pra primeira página — senão sobra uma
  // página que deixou de existir.
  useEffect(() => {
    setPage(1);
  }, [selectedType, selectedSort, searchTerm]);

  const { data, isLoading, isError, refetch, isFetching } = useListReports({
    page,
    limit: PAGE_SIZE,
    type: selectedType === "all" ? undefined : selectedType,
    search: searchTerm || undefined,
    sort: selectedSort,
  });

  const { handleDownload, handleShare, handleDelete, confirmationProps, sharePanelProps } =
    useReportActions();

  const openReport = useCallback(
    (report: ReportItem) => navigateTo(`${CompleteDesktopPaths.LIBRARY_REPORTS}/${report.id}`),
    [navigateTo],
  );

  const getMenuOptions = useCallback(
    (report: ReportItem) =>
      buildReportMenuOptions(report, {
        onView: openReport,
        onDownload: handleDownload,
        onShare: handleShare,
        onDelete: (target) => handleDelete(target),
      }),
    [openReport, handleDownload, handleShare, handleDelete],
  );

  const reports = data?.data ?? [];
  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.limit)) : 1;

  const renderContent = () => {
    if (isError && !data) {
      return (
        <EmptyStateFallback
          icon={<FaChartSimple />}
          title="Não foi possível carregar os relatórios."
          description="Verifique sua conexão e tente de novo."
          size="small"
          variant="minimal"
          cta={
            <Button scheme="primary" variant="outline" loading={isFetching} onClick={() => refetch()}>
              Tentar novamente
            </Button>
          }
        />
      );
    }

    const listProps = {
      reports,
      isLoading,
      currentPage: page,
      totalPages,
      onPageChange: setPage,
      onOpenReport: openReport,
      getMenuOptions,
    };

    return isMobileLargeDown ? <MobileReportsList {...listProps} /> : <ReportsGrid {...listProps} />;
  };

  return (
    <div className={styles.view}>
      <ReportsToolbar
        search={search}
        onSearch={handleSearch}
        onSearchChange={onSearchChange}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedSort={selectedSort}
        onSortChange={setSelectedSort}
      />
      {renderContent()}

      <ConfirmationFloatingPanel {...confirmationProps} />
      <ReportShareLinkFloatingPanel {...sharePanelProps} />
    </div>
  );
};

export default ReportsOverviewPage;
