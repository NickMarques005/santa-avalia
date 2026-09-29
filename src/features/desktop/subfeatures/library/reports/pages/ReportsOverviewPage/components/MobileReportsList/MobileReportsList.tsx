import BaseList from "@/shared/components/display/list/BaseList";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import styles from "./MobileReportsList.module.scss";
import { MobileReportsListProps } from "./types";
import MobileDefaultReportListCard from "@/features/reports/components/_cards/MobileDefaultReportListCard";
import EmptyReportFallback from "../EmptyReportsFallback";

const MobileReportsList: React.FC<MobileReportsListProps> = ({
  reports,
  isLoading = false,
  currentPage,
  totalPages,
  onPageChange,
  onOpenReport,
  getMenuOptions,
}) => {
  return (
    <BaseList
      items={reports}
      renderItem={(report) => (
        <MobileDefaultReportListCard
          key={report.id}
          report={report}
          onClick={onOpenReport ? () => onOpenReport(report) : undefined}
          menuOptions={getMenuOptions?.(report)}
        />
      )}
      isEmpty={reports.length === 0}
      containerClassName={styles.reportsListContainer}
      listClassName={styles.reportsList}
      emptyComponent={<EmptyReportFallback />}
      initialLoading={isLoading}
      initialLoadingComponent={<SkeletonCardList cardHeight={"120px"} />}
      paginatedSkeletonCount={3}
      usePagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
    />
  );
};

export default MobileReportsList;
