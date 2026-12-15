import type { EvaluationStatus } from "@/shared/types/evaluation/evaluation.types";

// Espelha `eventPostEvent.dto.ts` do backend (`GET events/:id/post-event[/projects]`).

// full = gestão (canManageEvaluations), antes e depois da divulgação; published = demais membros após a divulgação;
// hidden = demais membros antes da divulgação. Não existe posição: a premiação vem de `GET events/:id/awards`.
export type PostEventResultVisibility = "full" | "published" | "hidden";

export interface PostEventResultSummary {
  visibility: PostEventResultVisibility;
  publishedAt: string | null;
  average: number | null;
  maxScore: number;
  /** Projetos com nota. */
  gradedCount: number;
  totalProjects: number;
  /** Projetos com nota por faixa de maxScore/10 (a última inclui a máxima); vazio com hidden ou sem notas. */
  distribution: number[];
}

export interface PostEventEvaluatorProgress {
  /** id do User, ou external:<inviteId>. */
  key: string;
  name: string;
  avatarUrl: string | null;
  external: boolean;
  // Realizadas: enviadas + grupo não compareceu (regra do backend, EVALUATION_DONE_STATUSES).
  completed: number;
  total: number;
}

export interface PostEventEvaluatorEngagement {
  total: number;
  active: number;
  /** Último envio de avaliação no evento (ISO); null se ninguém enviou. */
  lastActivityAt: string | null;
  /** Todos os avaliadores, menor % concluída primeiro — paginado localmente. */
  evaluators: PostEventEvaluatorProgress[];
}

export interface PostEventParticipationItem {
  evaluationId: string;
  projectId: string;
  projectName: string;
  projectImage: string | null;
  disciplineName: string | null;
  status: EvaluationStatus;
  /** `false` = sem nota possível: form sem pontuação calculada e sem nota final manual, e nenhuma nota gravada. */
  graded: boolean;
  grade: number | null;
  maxScore: number;
}

export interface PostEventParticipation {
  total: number;
  completed: number;
  notCompleted: number;
  items: PostEventParticipationItem[];
}

export interface PostEventOverview {
  engagement: PostEventEvaluatorEngagement | null;
  result: PostEventResultSummary;
  participation: PostEventParticipation | null;
}

export type PostEventProjectCoverage = "complete" | "partial" | "none";
/** Por nota (só gestão) ou nome; sem nota sempre no fim. Não existe posição. */
export type PostEventProjectSort = "nameAsc" | "nameDesc" | "gradeDesc" | "gradeAsc";

export type PostEventProjectFlag = "revised" | "outlier" | "unrated";

export interface PostEventProjectRow {
  projectId: string;
  projectName: string;
  projectImage: string | null;
  completedEvaluations: number;
  totalEvaluations: number;
  coverage: PostEventProjectCoverage;
  score: number | null;
  maxScore: number;
  flags: PostEventProjectFlag[];
}

export interface PostEventProjectsPage {
  items: PostEventProjectRow[];
  total: number;
  page: number;
  pageSize: number;
  coverageCounts: Record<PostEventProjectCoverage, number>;
  canViewResults: boolean;
}

export interface PostEventProjectsQuery {
  search?: string;
  coverage?: PostEventProjectCoverage;
  sort?: PostEventProjectSort;
  page: number;
  pageSize: number;
}
