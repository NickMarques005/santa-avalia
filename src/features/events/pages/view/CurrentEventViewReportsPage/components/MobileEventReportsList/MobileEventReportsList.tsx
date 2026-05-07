import BaseList from "@/shared/components/display/list/BaseList";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import styles from "./MobileEventReportsList.module.scss";
import { useEffect, useState } from "react";
import { MobileEventReportsListProps } from "./types";
import EventReportsFallback from "../EventReportsFallback";
import MobileDefaultReportListCard from "@/shared/components/display/card/report/MobileDefaultReportListCard";

const MobileEventReportsList: React.FC<MobileEventReportsListProps> = ({
  reports,
  onClickReport,
}) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, [reports]);

  return (
    <BaseList
      items={reports}
      renderItem={(report) => (
        <MobileDefaultReportListCard
          onClick={onClickReport}
          key={report.id}
          report={report}
          cardHeight={"120px"}
        />
      )}
      isEmpty={reports.length === 0}
      containerClassName={styles.reportsListContainer}
      listClassName={styles.reportsList}
      emptyComponent={<EventReportsFallback />}
      initialLoading={isLoading}
      initialLoadingComponent={<SkeletonCardList cardHeight={"120px"} />}
      paginatedSkeletonCount={3}
    />
  );
};

export default MobileEventReportsList;
