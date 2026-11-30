import type { Evaluation, EvaluationLockReason, EvaluationStatus } from "../../../shared/types/evaluation/evaluation.types";
import type { EvaluationTimer } from "../../../shared/types/evaluation/evaluationTimer.types";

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
  // Bloqueio da minha avaliação (pausa da gestão, revisão do form, projeto retirado) — desativa o "Continuar".
  lockedAt: string | null;
  lockReason: EvaluationLockReason | null;
  // Começou depois do fim da sessão — "Concluída com atraso".
  startedLate: boolean;
  discarded: boolean;
  // Cronômetro da minha avaliação ("Tempo por avaliação"); null sem avaliação ou nunca iniciado.
  timer: EvaluationTimer | null;
  sessionStartsAt: string | null;
  sessionEndsAt: string | null;
  // Outros avaliadores que já concluíram este vínculo: total + os 5 mais recentes.
  evaluatedBy: { count: number; members: { id: string; name: string; avatarUrl: string | null }[] };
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
