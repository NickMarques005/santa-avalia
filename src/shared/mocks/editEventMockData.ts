// @/shared/mocks/editEventGeneralMockData.ts

import type { AppTask } from "@/shared/types/features/task/task.types";
import type {
  EventTimelineStep,
  EventMainTaskKey,
} from "@/shared/types/features/event/event-task.types";
import { ProjectDistributionData } from "../types/features/event/event-project.types";

export const mockEventTimeline: EventTimelineStep[] = [
  { key: "created", label: "Criado", date: "2025-12-15", status: "completed" },
  {
    key: "published",
    label: "Publicado",
    date: "2026-02-20",
    status: "current",
  },
  { key: "started", label: "Início", date: "2026-05-22", status: "pending" },
  { key: "ended", label: "Encerrado", date: "2026-05-26", status: "pending" },
];

/**
 * Fases 1 (Preparação) e 2 (Configuração) completas → 2/4 fases = 50% progresso.
 */
export const mockEventTaskStatuses: Partial<Record<EventMainTaskKey, boolean>> =
  {
    basic_info: true,
    members: true,
    resources: true,
    forms: true,
    evaluations: true,
    published: false,
    responses: false,
    closed: false,
    report: false,
  };

export const mockProjectDistribution: ProjectDistributionData = {
  total: 24,
  distribution: [
    {
      status: "evaluated",
      label: "Avaliado",
      count: 8,
      percentage: 33,
      color: "#ce2b5c",
    }, // brand red
    {
      status: "in_evaluation",
      label: "Em Avaliação",
      count: 6,
      percentage: 25,
      color: "#6366f1",
    }, // indigo
    {
      status: "pending",
      label: "Pendente",
      count: 8,
      percentage: 33,
      color: "#94a3b8",
    }, // slate
    {
      status: "cancelled",
      label: "Cancelado",
      count: 2,
      percentage: 8,
      color: "#f87171",
    }, // red leve
  ],
  evaluatorCoverage: {
    percentage: 82,
    assignedProjects: 16,
    unassignedProjects: 8,
    totalProjects: 24,
  },
};

export const mockPendingTasks: AppTask[] = [
  {
    id: "task-1",
    title: "Publicar evento piloto",
    status: "todo",
    priority: "high",
    dueDate: "2026-02-20",
    assignedTo: "Fernanda Alves",
    createdAt: "2026-01-10T10:00:00Z",
    scope: "event",
  },
  {
    id: "task-2",
    title: "Definir comissão avaliadora",
    status: "todo",
    priority: "high",
    dueDate: "2026-02-25",
    assignedTo: "Rafael Costa",
    createdAt: "2026-01-10T10:00:00Z",
    scope: "event",
  },
  {
    id: "task-3",
    title: "Revisar cronograma final",
    status: "in_progress",
    priority: "medium",
    dueDate: "2026-03-05",
    assignedTo: "Juliana Costa",
    createdAt: "2026-01-12T09:00:00Z",
    scope: "event",
  },
  {
    id: "task-4",
    title: "Gerar relatório consolidado",
    status: "todo",
    priority: "low",
    dueDate: "2026-03-10",
    assignedTo: "Carlos Mendes",
    createdAt: "2026-01-15T11:00:00Z",
    scope: "event",
  },
  {
    id: "task-5",
    title: "Configurar avaliações finais",
    status: "done",
    priority: "medium",
    dueDate: "2026-01-15",
    assignedTo: "André Souza",
    createdAt: "2026-01-05T08:00:00Z",
    scope: "event",
  },
  {
    id: "task-6",
    title: "Revisar formulários de inscrição",
    status: "cancelled",
    priority: "low",
    dueDate: "2026-01-20",
    assignedTo: "Fernanda Alves",
    createdAt: "2026-01-05T08:30:00Z",
    scope: "event",
  },
];
