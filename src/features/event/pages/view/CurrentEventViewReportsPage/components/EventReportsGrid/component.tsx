import React, { useEffect, useState } from "react";
import BaseGrid from "@/shared/components/grid/BaseGrid";
import SkeletonCardGrid from "@/shared/components/skeleton/grid/SkeletonCardGrid";
import styles from "./EventReportsGrid.module.scss";
import EventReportsFallback from "../EventReportsFallback";
import { EventReportsGridProps } from "./types";
import DefaultReportGridCard from "@/shared/components/card/report/DefaultReportGridCard";

const EventReportsGrid: React.FC<EventReportsGridProps> = ({
    reports,
    initialLoading = true,
}) => {
    const [isLoading, setIsLoading] = useState<boolean>(initialLoading);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 2000);
        return () => clearTimeout(timer);
    }, [reports]);

    const handleToggleMenu = (reportId: string) => {
        console.log("Toggle menu for report:", reportId);
    };

    return (
        <BaseGrid
            items={reports || []}
            renderCard={(report) => (
                <DefaultReportGridCard
                    key={report.id}
                    report={report}
                    className={styles.reportCard}
                    onToggleMenu={() => handleToggleMenu(report.id)}
                />
            )}
            isEmpty={!reports || reports.length === 0}
            emptyComponent={<EventReportsFallback />}
            initialLoading={isLoading}
            className={styles.reportsGrid}
            minCardWidth={280}
            gap={8}
            initialLoadingComponent={
                <SkeletonCardGrid
                    gridGap={8}
                    cardMinWidth={280}
                    cardHeight="320px"
                    gridClassName={styles.reportsGrid}
                />
            }
        />
    );
};

export default EventReportsGrid;