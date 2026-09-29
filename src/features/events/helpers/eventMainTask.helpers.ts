import {
  EVENT_SETUP_TASKS,
  PHASE_TASK_LIST_GAP,
  PHASE_TASK_LIST_PADDING_BOTTOM,
  PHASE_TASK_LIST_PADDING_TOP,
  PHASE_TASK_ROW_HEIGHT,
} from "@/features/events/constants/eventMainTasks.constants";
import type {
  EventMainTaskKey,
  EventMainTaskStatus,
  EventTaskPhase,
} from "@/features/events/types/event-task.types";

export type EventPhaseCardStatus = "completed" | "current" | "locked";

export interface EventPhaseSummary {
  phase: EventTaskPhase;
  status: EventPhaseCardStatus;
  doneCount: number;
  totalCount: number;
  tasks: EventMainTaskStatus[];
}

const PHASES: EventTaskPhase[] = [1, 2, 3, 4];

export function derivePhaseSummaries(
  taskStatuses: Partial<Record<EventMainTaskKey, boolean>>,
): EventPhaseSummary[] {
  const raw = PHASES.map((phase) => {
    const tasks: EventMainTaskStatus[] = EVENT_SETUP_TASKS.filter(
      (t) => t.phase === phase,
    ).map((task) => ({ ...task, done: taskStatuses[task.key] ?? false }));
    const doneCount = tasks.filter((t) => t.done).length;
    return { phase, tasks, doneCount, totalCount: tasks.length };
  });

  const currentPhase =
    raw.find((p) => p.doneCount < p.totalCount)?.phase ??
    raw[raw.length - 1].phase;

  return raw.map((p) => {
    const isAfterCurrent = p.phase > currentPhase;
    const doneCount = isAfterCurrent ? 0 : p.doneCount;
    const tasks = isAfterCurrent
      ? p.tasks.map((t) => ({ ...t, done: false }))
      : p.tasks;

    let status: EventPhaseCardStatus;
    if (doneCount === p.totalCount) status = "completed";
    else if (p.phase === currentPhase) status = "current";
    else status = "locked";

    return {
      phase: p.phase,
      status,
      doneCount,
      totalCount: p.totalCount,
      tasks,
    };
  });
}

export function computeEventProgress(
  taskStatuses: Partial<Record<EventMainTaskKey, boolean>>,
): number {
  const total = EVENT_SETUP_TASKS.length;
  const done = EVENT_SETUP_TASKS.filter((t) => taskStatuses[t.key]).length;
  return Math.round((done / total) * 100);
}

function toSafeNumber(value: unknown, fallback: number): number {
  const num = typeof value === "number" ? value : Number(value);
  return Number.isFinite(num) ? num : fallback;
}

const MAX_PHASE_DISTANCE = 3; // maior distância possível entre 4 fases (1..4)

export function getExpansionRatioByDistance(distance: number): number {
  const safeDistance = Math.max(0, toSafeNumber(distance, MAX_PHASE_DISTANCE));
  return Math.max(0, 1 - safeDistance / MAX_PHASE_DISTANCE);
}

export function getPhaseTaskPanelHeight(taskCount: number): number {
  const safeCount = Math.max(0, Math.trunc(toSafeNumber(taskCount, 0)));
  if (safeCount === 0) return 0;
  return (
    safeCount * PHASE_TASK_ROW_HEIGHT +
    Math.max(0, safeCount - 1) * PHASE_TASK_LIST_GAP +
    PHASE_TASK_LIST_PADDING_TOP +
    PHASE_TASK_LIST_PADDING_BOTTOM
  );
}
