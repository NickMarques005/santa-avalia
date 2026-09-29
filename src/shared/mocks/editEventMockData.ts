// @/shared/mocks/editEventGeneralMockData.ts

import type {
  EventTimelineStep,
  EventMainTaskKey,
} from "@/features/events/types/event-task.types";
import { ProjectDistributionData } from "../../features/events/types/event-project.types";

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
