import React from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import SkeletonReportGridCard from "@/shared/components/feedback/skeleton/card/report/SkeletonReportGridCard";
import styles from "./ReportsGrid.module.scss";
import { ReportsGridProps } from "./types";
import DefaultReportGridCard from "@/features/reports/components/_cards/DefaultReportGridCard";
import EmptyReportFallback from "../EmptyReportsFallback";

const ReportsGrid: React.FC<ReportsGridProps> = ({
  reports,
  isLoading = false,
  currentPage,
  totalPages,
  onPageChange,
  onOpenReport,
  getMenuOptions,
  onDownload,
  onShare,
  isMobile = false,
}) => {
  return (
    <BaseGrid
      items={reports}
      renderCard={(report) => (
        <DefaultReportGridCard
          key={report.id}
          report={report}
          className={styles.reportCard}
          onClick={onOpenReport ? () => onOpenReport(report) : undefined}
          menuOptions={getMenuOptions?.(report)}
          onDownload={onDownload}
          onShare={onShare}
          compact={isMobile}
        />
      )}
      isEmpty={reports.length === 0}
      emptyComponent={<EmptyReportFallback />}
      initialLoading={isLoading}
      skeletonCard={<SkeletonReportGridCard compact={isMobile} />}
      wrapperClassName={styles.reportsGridWrapper}
      className={isMobile ? styles.reportsGridMobile : styles.reportsGrid}
      minCardWidth={isMobile ? 160 : 280}
      gap={isMobile ? 12 : 16}
      usePagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
    />
  );
};

export default ReportsGrid;
