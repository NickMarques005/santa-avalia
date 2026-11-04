import type { Evaluation, EvaluationStatus } from "./evaluation.types";

// Vínculos "abertos" que o usuário pode avaliar por conta própria (GET events/:id/open-assignments).
// available = pode começar · scheduled = a sessão ainda não abriu · mine = já tem avaliação ("Continuar") · full = lotado.
export type OpenAssignmentState = "available" | "scheduled" | "mine" | "full";

export interface OpenAssignmentForm {
  formAssignmentId: string;
  formId: string;
  formTitle: string;
  state: OpenAssignmentState;
  // null quando o usuário já está no vínculo (não ocupa vaga nova).
  slotsLeft: number | null;
  evaluationId: string | null;
  evaluationStatus: EvaluationStatus | null;
  sessionStartsAt: string | null;
  sessionEndsAt: string | null;
}

export interface OpenAssignmentProject {
  projectId: string;
  projectName: string;
  projectImageUrl: string | null;
  forms: OpenAssignmentForm[];
}

export interface OpenAssignments {
  projects: OpenAssignmentProject[];
}

export interface ClaimEvaluationResult {
  evaluation: Evaluation;
  // false = o usuário já tinha a avaliação (claim repetido, idempotente).
  created: boolean;
}
