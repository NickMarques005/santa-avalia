import React from "react";
import styles from "./OverviewTasksDashboardSection.module.scss";
import WeeklyHighlightsCard from "./components/WeeklyHighlightsCard/WeeklyHighlightsCard";
import { TasksOverviewSummary } from "@/features/tasks/types/task-overview-summary.types";
import PendingTasksCard from "./components/PendingTasksCard";
import CompletionRateCard from "./components/CompletionRateCard";
import DashboardGridItem from "@/shared/components/layout/dashboard/DashboardGridItem";
import MiniCardStatsRow from "./components/MiniCardStatsRow";

interface OverviewTasksDashboardSectionProps {
  summary: TasksOverviewSummary;
  onNavigateToMyTasks?: () => void;
  onCreateTask?: () => void;
}

const OverviewTasksDashboardSection: React.FC<
  OverviewTasksDashboardSectionProps
> = ({ summary, onNavigateToMyTasks, onCreateTask }) => {
  const {
    pendingCount,
    criticalCount,
    dueTodayCount,
    newTasksCount,
    upcomingDueCount,
    completionRate,
    completionDeltaPct,
    completionHistory,
  } = summary;

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.dashboard}>
        <PendingTasksCard count={pendingCount} className={styles.pendingArea} />

        <DashboardGridItem className={styles.criticalTodayArea}>
          <MiniCardStatsRow
            criticalCount={criticalCount}
            dueTodayCount={dueTodayCount}
          />
        </DashboardGridItem>

        <CompletionRateCard
          rate={completionRate}
          deltaPct={completionDeltaPct}
          history={completionHistory}
          className={styles.completionArea}
        />
        <WeeklyHighlightsCard
          newTasksCount={newTasksCount}
          upcomingDueCount={upcomingDueCount}
          onStatClick={onNavigateToMyTasks}
          onCreateTask={onCreateTask}
          className={styles.highlightsArea}
        />
      </div>
    </div>
  );
};

export default OverviewTasksDashboardSection;
