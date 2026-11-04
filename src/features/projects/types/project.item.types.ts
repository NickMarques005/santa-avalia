import { ProjectGroupMember, ProjectStatus } from "./project.types";

export type { ProjectGroupMember };

export interface CompactProjectViewItemData {
  id: string;
  avatarUrl?: string;
  name: string;
  description?: string | null;
  status?: ProjectStatus;
  // Campo opcional usado na vitrine de destaque (ProjectsSection do
  // CurrentEventViewPage) — ausente/undefined até o backend expor.
  featured?: boolean;
  groupMembers?: ProjectGroupMember[];
  membersCount?: number;
}

/**
 * DTO de projeto atribuído para avaliação.
 * Retornado por GET /projects/assigned
 *
 * Para avaliador: só os projetos atribuídos a ele.
 * Para admin/gerente: todos os projetos do evento ativo
 *   com contagem de avaliações recebidas.
 */

export interface AssignedProjectItemData {
    projectId: string;
    projectName: string;
    eventId: string;
    eventName: string;
    status: ProjectStatus;
    /** Avaliações já submetidas para este projeto */
    completedEvaluations: number;
    /** Total de avaliações esperadas (formulários × avaliadores) */
    totalEvaluations: number;
    assignedAt: string; // ISO 8601
}