import type { EventActivity, EventActivityKind } from "@/features/activities/types/activity.types";

export type TaskActivityKind = Extract<
  EventActivityKind,
  "task-created" | "task-completed" | "task-updated" | "task-blocked" | "task-deleted"
>;

// GET /tasks/recent-activity — projeção de EventActivity restrita a kind:"task-*".
export type TaskActivity = EventActivity & { kind: TaskActivityKind };
