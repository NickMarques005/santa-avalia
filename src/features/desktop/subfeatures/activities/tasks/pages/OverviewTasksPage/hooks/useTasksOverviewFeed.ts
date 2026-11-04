import { useGetTasksOverviewSummary } from "@/features/tasks/services/useGetTasksOverviewSummary.api";
import { useGetUrgentTasks } from "@/features/tasks/services/useGetUrgentTasks.api";
import { useGetEventsPendingTasks } from "@/features/tasks/services/useGetEventsPendingTasks.api";
import { useGetRecentTaskActivity } from "@/features/tasks/services/useGetRecentTaskActivity.api";

// Organiza o que os 4 endpoints de dashboard já entregam prontos —
// GET /tasks/overview-summary, /tasks/urgent, /tasks/events-pending e
// /tasks/recent-activity — sem nenhuma agregação client-side (RDN Tasks §9:
// as heurísticas do summary são responsabilidade do backend).
export function useTasksOverviewFeed() {
  const summaryQuery = useGetTasksOverviewSummary();
  const urgentQuery = useGetUrgentTasks({ limit: 7 });
  const eventsPendingQuery = useGetEventsPendingTasks();
  const recentActivityQuery = useGetRecentTaskActivity({ limit: 10 });

  return {
    summary: summaryQuery.data,
    urgentTasks: urgentQuery.data ?? [],
    eventsWithPendingTasks: eventsPendingQuery.data ?? [],
    recentTaskActivities: recentActivityQuery.data ?? [],
    isLoadingSummary: summaryQuery.isLoading,
    isLoading:
      summaryQuery.isLoading ||
      urgentQuery.isLoading ||
      eventsPendingQuery.isLoading ||
      recentActivityQuery.isLoading,
  };
}
