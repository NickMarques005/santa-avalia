export type EventTaskPhase = 1 | 2 | 3 | 4;

export type EventMainTaskKey =
  | "basic_info"
  | "members"
  | "resources"
  | "forms"
  | "evaluations"
  | "published"
  | "responses"
  | "closed"
  | "report";

export interface EventMainTask {
  key: EventMainTaskKey;
  label: string;
  phase: EventTaskPhase;
  description?: string;
}

export interface EventMainTaskStatus extends EventMainTask {
  done: boolean;
}

export interface EventProgressData {
  taskStatuses: Partial<Record<EventMainTaskKey, boolean>>;
  progress: number; // 0-100, calculado linearmente por task concluída (doneCount / 9), não por fase
}

export type EventTimelineStepKey =
  | "created"
  | "published"
  | "started"
  | "ended";

export type EventTimelineStepStatus = "completed" | "current" | "pending";

export interface EventTimelineStep {
  key: EventTimelineStepKey;
  label: string;
  date?: string | null;
  status: EventTimelineStepStatus;
}

export interface EventTimelineData {
  steps: EventTimelineStep[];
}