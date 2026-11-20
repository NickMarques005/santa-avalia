import React, { useMemo } from "react";
import EvaluationCompletionCard from "../../sections/EvaluationCompletionSection/EvaluationCompletionSection";
import SubmissionTimelineCard from "../../sections/SubmissionTimelineSection/SubmissionTimelineSection";
import ActiveEvaluationsSection from "../../sections/ActiveEvaluationsSection/ActiveEvaluationsSection";
import { useInsightsOverview } from "@/features/home/services/homeInsights.api";
import type { HomeInsightEvent } from "@/features/home/types/home-insights.types";
import DashboardGrid from "@/shared/components/layout/dashboard/DashboardGrid";
import DashboardGridItem from "@/shared/components/layout/dashboard/DashboardGridItem";
import styles from "./EvaluationOverviewWrapperSection.module.scss";
import EvaluatorRankingSection from "../../sections/EvaluatorRankingSection/EvaluatorRankingSection";
import EvaluationAverageScoreSection from "../../sections/EvaluationAverageScoreSection";

// Comparativo de médias: os 6 mais recentes já vêm marcados (a lista chega em andamento → encerrados recentes).
const DEFAULT_COMPARED_EVENTS = 6;

interface EvaluationOverviewWrapperSectionProps {
  /** Eventos que gerencio (opções do comparativo de médias). */
  events: HomeInsightEvent[];
}

const EvaluationOverviewWrapperSection: React.FC<EvaluationOverviewWrapperSectionProps> = ({ events }) => {
  const { data: insights, isLoading } = useInsightsOverview();
  const availableEventOptions = useMemo(() => events.map((e) => ({ value: e.id, label: e.name })), [events]);
  const recentEventIds = useMemo(() => events.slice(0, DEFAULT_COMPARED_EVENTS).map((e) => e.id), [events]);

  return (
    <DashboardGrid columns="1fr 2.8fr" gap="md" className={styles.outerGrid}>
      {/* Coluna esquerda — gap menor entre ranking e active */}
      <div className={styles.leftCol}>
        <DashboardGrid columns="1fr" gap="md" className={styles.leftGrid}>
          <DashboardGridItem className={styles.rankingCell}>
            <EvaluatorRankingSection evaluators={insights?.evaluatorRanking ?? []} isLoading={isLoading} />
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
            <DashboardGrid
              columns="1fr 1.6fr"
              gap="md"
              className={styles.topRightGrid}
            >
              <DashboardGridItem>
                <EvaluationCompletionCard completion={insights?.completion} />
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
