import { Discipline, DisciplineComputedFields } from "@/features/disciplines/types/discipline.types";
import { ProjectGroupMember, ProjectStatus } from "@/features/projects/types/project.types";

// Item usado na gestão/edição de disciplinas
export type EditDisciplineItem = Discipline & DisciplineComputedFields;

// ─────────────────────────────────────────────────────────────────────
// Tipo de detalhe — só carregado na página de visualização da disciplina
// (GET /events/:eventId/disciplines/:disciplineId).
// ─────────────────────────────────────────────────────────────────────

export interface DisciplineProjectLink {
  id: string;
  name: string;
  avatarUrl?: string;
  // Ver ProjectBase.isScheduled — real definição de "Agendado" hoje.
  isScheduled?: boolean;
  // Situação frente às avaliações (avaliado/incompleto/…) — tem prioridade sobre "Agendado" no badge.
  status?: ProjectStatus;
  isPublished: boolean;
  // sub-dado exibido no pill card, abaixo do nome — evita o card ficar vazio
  memberCount?: number;
  // Membros reais (pra AvatarGroup) e disciplineIds completo (pra abrir o
  // painel "Anexar disciplinas" já sabendo o que está vinculado) — ambos já
  // vêm de graça no useListEventProjects que popula linkedProjects
  // (useDisciplineDetail.ts), só precisavam sobreviver ao mapeamento.
  groupMembers?: ProjectGroupMember[];
  disciplineIds?: string[];
}

// Entrada do feed de "Atividade recente" da disciplina — mesmo shape usado
// em ProjectActivityLogEntry/FormActivityLogEntry.
export interface DisciplineActivityLogEntry {
  id: string;
  message: string;
  actorName?: string;
  actorAvatarUrl?: string;
  createdAt: string;
}

// Estende o item de lista com a lista completa de projetos vinculados (não
// só o projectsCount agregado de DisciplineComputedFields).
export type EditDisciplineDetail = EditDisciplineItem & {
  fullDescription?: string;
  linkedProjects: DisciplineProjectLink[];
  recentActivity?: DisciplineActivityLogEntry[];
};
