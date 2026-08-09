export type TaskPendingSeverity = "critical" | "warning" | "neutral";

export interface EventWithPendingTasks {
  id: string;
  name: string;
  avatarUrl?: string;
  dateRangeLabel: string;
  projectCount: number;
  pendingTasksCount: number;
  severity: TaskPendingSeverity;
}