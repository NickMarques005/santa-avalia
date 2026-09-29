import React from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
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
        />
      )}
      isEmpty={reports.length === 0}
      emptyComponent={<EmptyReportFallback />}
      initialLoading={isLoading}
      initialLoadingComponent={
        <SkeletonCardGrid
          gridGap={18}
          cardMinWidth={280}
          cardHeight="260px"
          gridClassName={styles.reportsGrid}
        />
      }
      wrapperClassName={styles.reportsGridWrapper}
      className={styles.reportsGrid}
      minCardWidth={280}
      gap={16}
      usePagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
    />
  );
};

export default ReportsGrid;
