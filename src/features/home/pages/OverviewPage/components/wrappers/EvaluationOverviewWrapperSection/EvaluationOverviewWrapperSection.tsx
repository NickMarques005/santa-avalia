import React from "react";
import EvaluationCompletionCard from "../../sections/EvaluationCompletionSection/EvaluationCompletionSection";
import SubmissionTimelineCard from "../../sections/SubmissionTimelineSection/SubmissionTimelineSection";
import ActiveEvaluationsSection from "../../sections/ActiveEvaluationsSection/ActiveEvaluationsSection";
import { eventAverageScoreMock } from "@/shared/mocks/evaluationInsightsMockData";
import DashboardGrid from "@/shared/components/layout/dashboard/DashboardGrid";
import DashboardGridItem from "@/shared/components/layout/dashboard/DashboardGridItem";
import styles from "./EvaluationOverviewWrapperSection.module.scss";
import EvaluatorRankingSection from "../../sections/EvaluatorRankingSection/EvaluatorRankingSection";
import EvaluationAverageScoreSection from "../../sections/EvaluationAverageScoreSection";

const allEvents = Object.values(eventAverageScoreMock);

const availableEventOptions = allEvents.map((evt) => ({
    value: evt.eventId,
    label: evt.eventName,
}));

const recentEventIds = allEvents.slice(-6).map((evt) => evt.eventId);

const EvaluationOverviewWrapperSection: React.FC = () => {
    return (
        <DashboardGrid columns="1fr 2.8fr" gap="md" className={styles.outerGrid}>

            {/* Coluna esquerda — gap menor entre ranking e active */}
            <div className={styles.leftCol}>
                <DashboardGrid columns="1fr" gap="md" className={styles.leftGrid}>
                    <DashboardGridItem className={styles.rankingCell}>
                        <EvaluatorRankingSection />
                    </DashboardGridItem>
                    <DashboardGridItem className={styles.activeCell}>
                        <ActiveEvaluationsSection />
                    </DashboardGridItem>
                </DashboardGrid>
            </div>

            {/* Coluna direita — gap padrão entre top row e timeline */}
            <div className={styles.rightCol}>
                <DashboardGrid columns="1fr" gap="md" className={styles.rightGrid}>
                    <DashboardGridItem className={styles.topRightCell}>
                        <DashboardGrid columns="1fr 1.6fr" gap="md" className={styles.topRightGrid}>
                            <DashboardGridItem>
                                <EvaluationCompletionCard />
                            </DashboardGridItem>
                            <DashboardGridItem className={styles.scoreCell}>
                                <EvaluationAverageScoreSection
                                    recentEventIds={recentEventIds}
                                    availableEvents={availableEventOptions}
                                />
                            </DashboardGridItem>
                        </DashboardGrid>
                    </DashboardGridItem>
                    <DashboardGridItem className={styles.timelineCell}>
                        <SubmissionTimelineCard />
                    </DashboardGridItem>
                </DashboardGrid>
            </div>

        </DashboardGrid>
    );
};

export default EvaluationOverviewWrapperSection;