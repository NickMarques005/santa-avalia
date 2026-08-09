import { TaskPendingSeverity } from "@/features/tasks/types/event-pending-task.types";

interface SeverityStyle {
  color: string;
  bgColor: string;
}

export function getPendingSeverity(
  pendingTasksCount: number,
): TaskPendingSeverity {
  if (pendingTasksCount >= 15) return "critical";
  if (pendingTasksCount >= 5) return "warning";
  return "neutral";
}

export function getTaskPendingSeverityStyle(
  severity: TaskPendingSeverity,
): SeverityStyle {
  switch (severity) {
    case "critical":
      return { color: "#C81E2C", bgColor: "#FDECEC" };
    case "warning":
      return { color: "#D97706", bgColor: "#FDF0E1" };
    default:
      return { color: "#6B7280", bgColor: "#F1F2F3" };
  }
}
