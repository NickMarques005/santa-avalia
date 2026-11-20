import React from "react";
import DashboardGrid from "@/shared/components/layout/dashboard/DashboardGrid";
import DashboardGridItem from "@/shared/components/layout/dashboard/DashboardGridItem";
import RecentlyEditedEventsSection from "../../sections/RecentlyEditedEventsSection";
import ProjectsAboveAverageSection from "../../sections/ProjectsAboveAverageSection";
import ProjectInfoSection from "../../sections/ProjectInfoSection";
import { EventOverviewWrapperSectionProps } from "./types";
import styles from "./EventOverviewWrapperSection.module.scss";
import { useInsightsOverview } from "@/features/home/services/homeInsights.api";

const EventOverviewWrapperSection: React.FC<EventOverviewWrapperSectionProps> = ({
    onEventClick,
    onViewAllEvents,
}) => {
    const { data: insights } = useInsightsOverview();

    return (
        <DashboardGrid columns="3fr 2fr" gap="md" className={styles.outerGrid}>

            {/* Coluna esquerda — eventos editados ocupa toda a altura */}
            <DashboardGridItem className={styles.eventsCell}>
                <RecentlyEditedEventsSection
                    onEventClick={onEventClick}
                    onViewAll={onViewAllEvents}
                />
            </DashboardGridItem>

            {/* Coluna direita — donut + info cards empilhados */}
            <DashboardGridItem className={styles.rightCell}>
                <DashboardGrid columns="1fr" gap="md" className={styles.rightGrid}>
                    <DashboardGridItem className={styles.donutCell}>
                        <ProjectsAboveAverageSection distribution={insights?.scoreDistribution} />
                    </DashboardGridItem>
                    <DashboardGridItem className={styles.infoCell}>
                        <ProjectInfoSection distribution={insights?.scoreDistribution} />
                    </DashboardGridItem>
                </DashboardGrid>
            </DashboardGridItem>

        </DashboardGrid>
    );
};

export default EventOverviewWrapperSection;