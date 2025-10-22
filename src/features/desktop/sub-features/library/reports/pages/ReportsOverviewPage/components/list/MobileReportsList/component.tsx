import BaseList from "@/shared/components/list/BaseList";
import SkeletonCardList from "@/shared/components/skeleton/list/SkeletonCardList";
import styles from "./MobileReportsList.module.scss";
import { useEffect, useState } from "react";
import { MobileReportsListProps } from "./types";
import EmptyReportFallback from "../../fallback/EmptyReportsFallback";
import MobileDefaultReportListCard from "@/shared/components/card/report/MobileDefaultReportListCard";

const MobileReportsList: React.FC<MobileReportsListProps> = ({ reports }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, [reports]);

  return (
    <BaseList
      items={reports}
      renderItem={(report) => <MobileDefaultReportListCard key={report.id} report={report} />}
      isEmpty={reports.length === 0}
      containerClassName={styles.reportsListContainer}
      listClassName={styles.reportsList}
      emptyComponent={<EmptyReportFallback />}
      initialLoading={isLoading}
      initialLoadingComponent={<SkeletonCardList cardHeight={"120px"} />}
      paginatedSkeletonCount={3}
    />
  );
};

export default MobileReportsList;