import type { Form } from "@/features/form/types/form.types";
import type { EvaluationAnswer } from "@/features/evaluations/types/evaluation.types";
import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";

/** Contratos de `/public/evaluations/:token…` (backend: externalEvaluationPublic.service.ts). */

export type ExternalTargetState = "pending" | "in_progress" | "completed";

export interface ExternalContextBlock {
  /** `EXTERNAL_CONTEXT_NOT_STARTED` | `EXTERNAL_CONTEXT_CLOSED`. */
  code: string;
  message: string;
}

/**
 * Quem avalia por este link. `account`: o e-mail do convite tem conta — exige login com ELA e a avaliação fica na conta
 * (`status` diz se o login atual serve). `anonymous`: sem conta, identidade do convite (nome/e-mail).
 */
export type ExternalIdentity =
  | { mode: "anonymous" }
  | { mode: "account"; status: "ok" | "login_required" | "wrong_account"; maskedEmail: string };

/** Evento/apresentação do convite — o que o cabeçalho das páginas públicas mostra. */
export interface ExternalContextView {
  type: "event" | "presentation";
  id: string;
  name: string;
  imageUrl: string | null;
  shortDescription: string | null;
  /** Fim previsto (já com prorrogação) — vira a contagem regressiva. */
  endsAt: string | null;
  blocked: ExternalContextBlock | null;
}

export interface ExternalInviteTarget {
  projectId: string;
  projectName: string;
  projectImageUrl: string | null;
  formId: string;
  formTitle: string;
  state: ExternalTargetState;
  /** Apresentação "um projeto por vez": false = ainda não é a vez deste projeto (ausente = aberto). */
  released?: boolean;
  /** A pessoa já é avaliadora designada deste par: a avaliação abre pela tela normal do app (com anexos). */
  appEvaluationId: string | null;
  submittedAt: string | null;
}

export interface ExternalInviteOverview {
  evaluator: { name: string };
  identity: ExternalIdentity;
  context: ExternalContextView;
  targets: ExternalInviteTarget[];
}

export interface ExternalEvaluationView {
  id: string;
  status: EvaluationStatus;
  answers: EvaluationAnswer[];
  generalFeedback: string;
  formRevision: number | null;
  finalGrade: number | null;
  finalPercentage: number | null;
  submittedAt: string | null;
  reopenReason: string | null;
}

export interface ExternalTargetBundle {
  evaluator: { name: string; email: string };
  identity: ExternalIdentity;
  context: ExternalContextView;
  project: { id: string; name: string; description: string | null; imageUrl: string | null };
  /** Já sem perguntas de upload (o externo não envia arquivo). */
  form: Form;
  evaluation: ExternalEvaluationView | null;
  edit: { allowed: boolean; code: string | null; message: string | null };
}

export interface ExternalSubmitResult {
  evaluator: { name: string; email: string };
  evaluation: ExternalEvaluationView;
}
