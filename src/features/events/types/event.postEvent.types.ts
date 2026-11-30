import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";

// Espelha `eventPostEvent.dto.ts` do backend (`GET events/:id/post-event[/projects]`).

// full = gestão (canManageEvaluations), antes e depois da divulgação; published = demais membros após a divulgação;
// hidden = demais membros antes da divulgação.
export type PostEventResultVisibility = "full" | "published" | "hidden";

export interface PostEventPodiumItem {
  projectId: string;
  projectName: string;
  projectImage: string | null;
  rank: number;
  tied: boolean;
  score: number;
}

export interface PostEventResultSummary {
  visibility: PostEventResultVisibility;
  publishedAt: string | null;
  average: number | null;
  maxScore: number;
  rankedCount: number;
  totalProjects: number;
  podium: PostEventPodiumItem[];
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
/** rank = 1º → último; rankDesc = último → 1º (sem nota sempre no fim). */
export type PostEventProjectSort = "rank" | "rankDesc" | "nameAsc" | "nameDesc";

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
  rank: number | null;
  tied: boolean;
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
