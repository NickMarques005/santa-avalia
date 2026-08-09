import React from "react";
import styles from "./OverviewTasksPage.module.scss";
import OverviewTasksDashboardSection from "./components/OverviewTasksDashboardSection/OverviewTasksDashboardSection";
import UrgentTasksSection from "./components/UrgentTasksSection/UrgentTasksSection";
import EventsWithPendingTasksCard from "./components/EventsWithPendingTasksCard/EventsWithPendingTasksCard";
import RecentTaskActivityCard from "./components/RecentTaskActivityCard/RecentTaskActivityCard";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import type { ManualTask } from "@/features/tasks/types/task.types";
import type {
  EventActivity,
  EventActivityKind,
} from "@/features/activities/types/activity.types";
import {
  mockOverviewSummary,
  mockOverviewUrgentTasks,
} from "./mocks/overviewTasksMockData";
import { mockEventsWithPendingTasks } from "./mocks/overviewEventsMockData";
import { mockRecentTaskActivities } from "./mocks/overviewTaskActivitiesMockData";
import { TasksOverviewSummary } from "./types/task-overview-summary.types";
import { EventWithPendingTasks } from "@/features/tasks/types/event-pending-task.types";

type TaskActivityKind = Extract<
  EventActivityKind,
  | "task-created"
  | "task-completed"
  | "task-updated"
  | "task-blocked"
  | "task-deleted"
>;

type TaskActivity = EventActivity & { kind: TaskActivityKind };

interface OverviewTasksPageProps {
  summary?: TasksOverviewSummary;
  urgentTasks?: ManualTask[];
  eventsWithPendingTasks?: EventWithPendingTasks[];
  recentTaskActivities?: TaskActivity[];
  onNavigateToMyTasks?: () => void;
  onNavigateToEvents?: () => void;
  onNavigateToActivityFeed?: () => void;
  onEventClick?: (event: EventWithPendingTasks) => void;
  onTaskClick?: (task: ManualTask) => void;
  onMarkDone?: (task: ManualTask) => void;
  onCreateTask?: () => void;
}

const OverviewTasksPage: React.FC<OverviewTasksPageProps> = ({
  summary = mockOverviewSummary,
  urgentTasks = mockOverviewUrgentTasks,
  eventsWithPendingTasks = mockEventsWithPendingTasks,
  recentTaskActivities = mockRecentTaskActivities,
  onNavigateToMyTasks,
  onNavigateToEvents,
  onNavigateToActivityFeed,
  onEventClick,
  onTaskClick,
  onMarkDone,
  onCreateTask,
}) => {
  return (
    <div className={styles.page}>
      <OverviewTasksDashboardSection
        summary={summary}
        onNavigateToMyTasks={onNavigateToMyTasks}
        onCreateTask={onCreateTask}
      />

      <div className={styles.belowDashboard}>
        <SectionSidebar gap="md" sticky={false} className={styles.sidebar}>
          <EventsWithPendingTasksCard
            events={eventsWithPendingTasks}
            onEventClick={onEventClick}
            onViewAll={onNavigateToEvents}
          />
          <RecentTaskActivityCard
            activities={recentTaskActivities}
            onViewAll={onNavigateToActivityFeed}
          />
        </SectionSidebar>

        <UrgentTasksSection
          tasks={urgentTasks}
          onViewAll={onNavigateToMyTasks}
          onTaskClick={onTaskClick}
          onMarkDone={onMarkDone}
        />
      </div>
    </div>
  );
};

export default OverviewTasksPage;
