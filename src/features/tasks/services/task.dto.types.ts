import type {
  ManualTaskStatus,
  TaskChecklistItem,
  TaskPriority,
  TaskRelated,
} from "@/features/tasks/types/task.types";

// POST /tasks — corpo por escopo (RDN Tasks §6). scope decide o resto dos
// campos exigidos: eventId é sempre obrigatório em "event"/"project", e
// projectId só existe em "project". dueDate é sempre ISO 8601 completo ou
// null.
export type CreatePersonalTaskDto = {
  title: string;
  scope: "personal";
  description?: string;
  priority?: TaskPriority;
  dueDate?: string | null;
  checklist?: TaskChecklistItem[];
};

export type CreateEventTaskDto = {
  title: string;
  scope: "event";
  eventId: string;
  description?: string;
  priority?: TaskPriority;
  dueDate?: string | null;
  assignees?: string[];
  checklist?: TaskChecklistItem[];
  related?: TaskRelated | null;
};

export type CreateProjectTaskDto = {
  title: string;
  scope: "project";
  eventId: string;
  projectId: string;
  description?: string;
  priority?: TaskPriority;
  dueDate?: string | null;
  assignees?: string[];
  checklist?: TaskChecklistItem[];
  related?: TaskRelated | null;
};

export type CreateTaskDto =
  | CreatePersonalTaskDto
  | CreateEventTaskDto
  | CreateProjectTaskDto;

// PATCH /tasks/:id — só metadados (título/descrição/prioridade/prazo/
// assignees/related/checklist). scope/eventId/projectId não são editáveis
// após a criação.
export interface UpdateTaskDto {
  title?: string;
  description?: string;
  priority?: TaskPriority;
  dueDate?: string | null;
  assignees?: string[];
  checklist?: TaskChecklistItem[];
  related?: TaskRelated | null;
}

// PATCH /tasks/:id/status — endpoint dedicado, nunca junto do PATCH de
// metadados.
export interface UpdateTaskStatusDto {
  status: ManualTaskStatus;
}
