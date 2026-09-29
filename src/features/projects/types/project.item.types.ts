import { AuditFields } from "../../../shared/types/audit/audit.types";
import { ProjectGroupMember, ProjectStatus } from "./project.types";

export type { ProjectGroupMember };

export interface PublicProjectRankingItemData {
  id: string;
  name: string;
  avatarUrl?: string;
  groupMembers?: ProjectGroupMember[];
  description?: string|null;
  avgGrade?: number|null;
  evaluationsCount?: number;
  score?: number;
}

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

export type PublicProjectItemData = {
  id: string;
  name: string;
  description?: string | null;
  avatarUrl?: string | null;
  eventId?: string;
  eventName?: string | null;
  avgGrade?: number | null;
  status?: ProjectStatus;
  groupMembers?: ProjectGroupMember[];
  evaluationIds?: string[];
  evaluationsCount?: number;
} & AuditFields;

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