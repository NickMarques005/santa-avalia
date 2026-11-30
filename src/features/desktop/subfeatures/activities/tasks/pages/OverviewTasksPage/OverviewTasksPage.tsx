import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./OverviewTasksPage.module.scss";
import OverviewTasksDashboardSection from "./components/OverviewTasksDashboardSection/OverviewTasksDashboardSection";
import UrgentTasksSection from "./components/UrgentTasksSection/UrgentTasksSection";
import EventsWithPendingTasksCard from "./components/EventsWithPendingTasksCard/EventsWithPendingTasksCard";
import RecentTaskActivityCard from "./components/RecentTaskActivityCard/RecentTaskActivityCard";
import PageSkeleton from "@/shared/components/feedback/skeleton/page/PageSkeleton";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import CreatePersonalTaskFloatingPanel from "@/features/desktop/components/CreatePersonalTaskFloatingPanel";
import EditTaskSidebar from "@/features/tasks/components/EditTaskSidebar";
import { CreatePersonalTaskProvider, useCreatePersonalTask } from "@/features/tasks/contexts/CreatePersonalTaskContext";
import { EditTaskProvider, useEditTask } from "@/features/tasks/contexts/EditTaskContext";
import { useTasksOverviewFeed } from "./hooks/useTasksOverviewFeed";
import { useUpdateTaskStatus } from "@/features/tasks/services/useUpdateTaskStatus.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import type { ManualTask } from "@/features/tasks/types/task.types";
import type { EventWithPendingTasks } from "@/features/tasks/types/event-pending-task.types";
import { TasksOverviewSummary } from "@/features/tasks/types/task-overview-summary.types";

const EMPTY_SUMMARY: TasksOverviewSummary = {
  pendingCount: 0,
  criticalCount: 0,
  dueTodayCount: 0,
  newTasksCount: 0,
  upcomingDueCount: 0,
  overdueCount: 0,
  completionRate: 0,
  completionDeltaPct: 0,
  completionHistory: [],
};

const OverviewTasksPageContent: React.FC = () => {
  const navigate = useNavigate();
  const { error } = useRequestToast();
  const { summary, urgentTasks, eventsWithPendingTasks, recentTaskActivities, isLoading, isLoadingSummary } = useTasksOverviewFeed();
  const statusMutation = useUpdateTaskStatus();

  const { open: openCreate } = useCreatePersonalTask();
  const { open: openEdit } = useEditTask();

  const handleMarkDone = useCallback(
    async (task: ManualTask) => {
      try {
        await statusMutation.mutateAsync({ taskId: task.id, scope: task.scope, status: "done" });
      } catch (e) {
        error(e instanceof Error ? e.message : "Não foi possível concluir a tarefa.");
      }
    },
    [statusMutation, error],
  );

  const handleEventClick = useCallback(
    (event: EventWithPendingTasks) => {
      navigate(`${CompleteDesktopPaths.ACTIVITIES_TASKS}/eventos?eventId=${event.id}`);
    },
    [navigate],
  );

  return (
    <div className={styles.page}>
      {isLoadingSummary ? (
        <PageSkeleton sections={[300]} content="none" />
      ) : (
        <OverviewTasksDashboardSection
          summary={summary ?? EMPTY_SUMMARY}
          onNavigateToMyTasks={() => navigate(`${CompleteDesktopPaths.ACTIVITIES_TASKS}/meus`)}
          onCreateTask={openCreate}
        />
      )}

      <div className={styles.belowDashboard}>
        <SectionSidebar gap="md" sticky={false} className={styles.sidebar}>
          <EventsWithPendingTasksCard
            events={eventsWithPendingTasks}
            onEventClick={handleEventClick}
            onViewAll={() => navigate(`${CompleteDesktopPaths.ACTIVITIES_TASKS}/eventos`)}
            initialLoading={isLoading}
          />
          <RecentTaskActivityCard
            activities={recentTaskActivities}
            onViewAll={() => navigate(CompleteDesktopPaths.ACTIVITIES_MY_ACTIVITIES)}
            initialLoading={isLoading}
          />
        </SectionSidebar>

        <UrgentTasksSection
          tasks={urgentTasks}
          onViewAll={() => navigate(`${CompleteDesktopPaths.ACTIVITIES_TASKS}/meus`)}
          onTaskClick={openEdit}
          onMarkDone={handleMarkDone}
          onCreateTask={openCreate}
          initialLoading={isLoading}
        />
      </div>

      <CreatePersonalTaskFloatingPanel />
      <EditTaskSidebar />
    </div>
  );
};

const OverviewTasksPage: React.FC = () => (
  <CreatePersonalTaskProvider>
    <EditTaskProvider>
      <OverviewTasksPageContent />
    </EditTaskProvider>
  </CreatePersonalTaskProvider>
);

export default OverviewTasksPage;
