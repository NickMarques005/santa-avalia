export type TaskPriority = "low" | "medium" | "high" | "critical";
export type TaskStatus =
  | "todo"
  | "in_progress"
  | "blocked"
  | "done"
  | "cancelled";
export type TaskScope = "personal" | "event" | "project";
export type AppTaskType = "event" | "project" | "form" | "form-builder" | "evaluation" | "report";

export interface TaskChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export interface AppTaskRelated {
  type: AppTaskType;
  id: string;
  label?: string;
}

export interface AppTask {
  id: string;
  title: string;
  description?: string;
  checklist?: TaskChecklistItem[];
  dueDate?: string | null;
  assignedBy?: string | null;
  assignedTo?: string | null;
  createdAt: string; // ISO
  updatedAt?: string | null; // ISO
  completed?: boolean;
  priority?: TaskPriority;
  status: TaskStatus;
  related?: AppTaskRelated | null;
  scope?: TaskScope;
  tags?: string[];
  meta?: Record<string, unknown>;
  eventId?: string;
}
