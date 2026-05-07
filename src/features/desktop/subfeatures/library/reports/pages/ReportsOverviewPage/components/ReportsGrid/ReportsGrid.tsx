import React from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import styles from "./ReportsGrid.module.scss";
import { ReportsGridProps } from "./types";
import DefaultReportGridCard from "@/shared/components/display/card/report/DefaultReportGridCard";
import EmptyReportFallback from "../EmptyReportsFallback";

const ReportsGrid: React.FC<ReportsGridProps> = ({ reports }) => {
  return (
    <BaseGrid
      items={reports}
      renderCard={(report) => (
        <DefaultReportGridCard
          key={report.id}
          report={report}
          className={styles.reportCard}
        />
      )}
      isEmpty={reports.length === 0}
      emptyComponent={<EmptyReportFallback />}
      wrapperClassName={styles.reportsGridWrapper}
      className={styles.reportsGrid}
      minCardWidth={280}
      gap={16}
    />
  );
};

export default ReportsGrid;
