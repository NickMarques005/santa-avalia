import BaseList from "@/shared/components/display/list/BaseList";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import styles from "./MobileReportsList.module.scss";
import { useEffect, useState } from "react";
import { MobileReportsListProps } from "./types";
import MobileDefaultReportListCard from "@/shared/components/display/card/report/MobileDefaultReportListCard";
import EmptyReportFallback from "../EmptyReportsFallback";

const MobileReportsList: React.FC<MobileReportsListProps> = ({ reports }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, [reports]);

  return (
    <BaseList
      items={reports}
      renderItem={(report) => (
        <MobileDefaultReportListCard key={report.id} report={report} />
      )}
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
