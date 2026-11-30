import { CompactDefaultUser } from "../../../shared/types/user/user.types";

export type TaskPriority = "low" | "medium" | "high" | "critical";

export type ManualTaskStatus =
  | "todo"
  | "in_progress"
  | "blocked"
  | "done"
  | "cancelled";

export type TaskScope = "personal" | "event" | "project";

export type AssignedTaskUser = CompactDefaultUser;

export interface TaskChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export type TaskRelatedType =
  | "event"
  | "project"
  | "form"
  | "form-builder"
  | "evaluation"
  | "report";

export interface TaskRelated {
  type: TaskRelatedType;
  id: string;
  label?: string;
}

export interface ManualTask {
  id: string;
  title: string;
  description?: string;
  checklist?: TaskChecklistItem[];
  status: ManualTaskStatus;
  priority?: TaskPriority;
  dueDate?: string | null;
  scope: TaskScope;
  event?: { id: string; label: string; avatarUrl?: string };
  eventId?: string; // presente quando scope !== "personal"
  projectId?: string; // presente quando scope === "project"
  related?: TaskRelated | null;
  // assignedBy/assignees só fazem sentido quando scope !== "personal" — uma
  // tarefa pessoal não tem "quem atribuiu", é sempre do próprio dono.
  assignedBy?: AssignedTaskUser;
  assignees?: AssignedTaskUser[]; // coletivo — qualquer um pode concluir por todos
  // Quem executou a ação de confirmar (mudar status pra "done")
  confirmedBy?: AssignedTaskUser;
  createdAt: string;
  updatedAt?: string | null;
}

export type AppTask = ManualTask;
