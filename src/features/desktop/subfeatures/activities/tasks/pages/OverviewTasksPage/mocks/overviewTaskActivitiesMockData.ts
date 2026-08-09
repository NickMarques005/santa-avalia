import type { EventActivity, EventActivityKind } from "@/features/activities/types/activity.types";

type TaskActivityKind = Extract<
  EventActivityKind,
  "task-created" | "task-completed" | "task-updated" | "task-blocked" | "task-deleted"
>;

type TaskActivity = EventActivity & { kind: TaskActivityKind };

function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 3_600_000).toISOString();
}

export const mockRecentTaskActivities: TaskActivity[] = [
  {
    id: "task-activity-1",
    activityType: "event",
    kind: "task-completed",
    scope: "task",
    eventId: "evt-2",
    message: "concluiu a tarefa \"Revisar avaliações do Projeto A\"",
    actor: { id: "user-1", name: "Marina", avatarUrl: "" },
    severity: "info",
    createdAt: hoursAgo(2),
    entity: { type: "task", label: "Revisar avaliações do Projeto A" },
    resources: { taskId: "next-1" },
  },
  {
    id: "task-activity-2",
    activityType: "event",
    kind: "task-deleted",
    scope: "task",
    eventId: "evt-3",
    message: "3 tarefas excluídas no Evento B",
    severity: "warning",
    createdAt: hoursAgo(5),
    entity: { type: "task" },
  },
  {
    id: "task-activity-3",
    activityType: "event",
    kind: "task-blocked",
    scope: "task",
    eventId: "evt-2",
    message: "Tarefa \"Aprovar resultados preliminares\" bloqueada recentemente",
    severity: "critical",
    createdAt: hoursAgo(8),
    entity: { type: "task", label: "Aprovar resultados preliminares" },
  },
  {
    id: "task-activity-4",
    activityType: "event",
    kind: "task-updated",
    scope: "task",
    eventId: "evt-4",
    message: "atualizou o prazo da tarefa \"Consolidar resultados da avaliação\"",
    actor: { id: "user-2", name: "Rafael", avatarUrl: "" },
    severity: "info",
    createdAt: hoursAgo(24),
    entity: { type: "task", label: "Consolidar resultados da avaliação" },
  },
];