import type { EvaluationTimer } from "@/shared/types/evaluation/evaluationTimer.types";
import { Form } from "@/shared/types/form/form.types";
import { FormAssignment } from "@/shared/types/form/form-assignment.types";
import { FormAssignedEvaluator } from "@/shared/types/form/form-assigned-evaluator.types";
import { Project, ProjectGroupMember } from "@/shared/types/project/project.types";
import { Occurrence } from "@/shared/types/common/period/period.types";
import { Evaluation } from "../../../shared/types/evaluation/evaluation.types";
import type { EventStatus } from "@/shared/types/event/event.structure.types";

// Resumo leve do evento — só o que o popover/timer da avaliação precisa,
// não a EventLiveData inteira (evita acoplar o bundle de avaliação ao
// domínio pesado do evento ao vivo).
export interface EvaluationEventSummary {
  id: string;
  name: string;
  slug?: string;
  // Só um evento `in_progress` conta como "em andamento": é quando a tela de avaliação entra na room dele.
  status?: EventStatus | null;
  // Usada como fundo do card de evento do EvaluationInfoPopover.
  imageUrl?: string | null;
  // Janela geral do evento (todas as sessões) — usada pelo card de evento do
  // EvaluationInfoPopover, diferente da janela da sessão atual (occurrence).
  startsAt: string;
  endsAt: string;
  // Fim efetivo do evento em andamento — usado como fallback do timer quando
  // o FormAssignment não tem sessão vinculada (occurrence null).
  effectiveEndAt: string;
  // "Tempo por avaliação" (minutos) do evento; null = cronômetro desligado.
  evaluationTimerMinutes?: number | null;
}

// Avaliador atribuído + progresso dele nesse vínculo — hasCompleted não
// existe em FormAssignedEvaluator (que é usado fora do contexto de uma
// avaliação específica); aqui no bundle enriquecido já vem calculado a
// partir da Evaluation desse avaliador pro mesmo formAssignment.
export interface EvaluationAssignedEvaluatorSummary extends FormAssignedEvaluator {
  hasCompleted: boolean;
}

// Janela da sessão do vínculo — informativa; quem decide se pode editar é `edit`.
export type EvaluationAvailabilityReason = "before_session" | "after_session";

export interface EvaluationAvailability {
  open: boolean;
  reason: EvaluationAvailabilityReason | null;
  sessionStartsAt: string | null;
  sessionEndsAt: string | null;
}

// "O avaliador pode editar/enviar AGORA?" — a MESMA decisão do autosave (servidor). `null` para quem só está
// vendo a avaliação de outro avaliador (gestão). `code` é um `ErrorCode` de edição (EVALUATION_NOT_EDITABLE, …).
export interface EvaluationEditState {
  allowed: boolean;
  code: string | null;
  message: string | null;
  details: Record<string, unknown> | null;
}

export interface EvaluationViewer {
  // O usuário logado é o avaliador desta avaliação.
  isEvaluator: boolean;
  // Tem canManageEvaluations (vê motivo de descarte, pesos e todos os avaliadores).
  canManage: boolean;
  // Pode abrir o resultado consolidado do projeto: gestão, ou o avaliador que enviou a avaliação com o evento terminado
  // e `evaluation.resultsVisibleToEvaluators` ligado.
  canViewProjectResult: boolean;
  // Por que o resultado do projeto está (ou não) aberto: `released` (gestão, ou avaliador liberado), `not_released`
  // (o evento não compartilha com avaliadores), `after_event_end` (libera quando o evento terminar) e
  // `needs_submission` (o avaliador ainda não enviou a própria avaliação).
  projectResultAccess: ProjectResultAccess;
  // O próprio avaliador pode desfazer o "não compareceu" que marcou (até o fim da sessão).
  canUndoNoShow?: boolean;
}

export type ProjectResultAccess = "released" | "not_released" | "after_event_end" | "needs_submission";

// Bundle completo que MakeEvaluationPage/ViewEvaluationPage/EvaluationResultsPage
// precisam pra renderizar — `GET /evaluations/:id/detail` (joins já resolvidos no servidor).
export interface EvaluationDetailBundle {
  evaluation: Evaluation;
  form: Form;
  event: EvaluationEventSummary | null;
  /** Avaliação de apresentação (`event` vem null): a apresentação dona do par projeto×form. */
  presentation?: {
    id: string;
    name: string;
    status: "draft" | "in_progress" | "finished";
    /** Cronômetro desta avaliação ("Tempo por projeto"). */
    timer?: EvaluationTimer | null;
  } | null;
  project: Project;
  formAssignment: FormAssignment;
  occurrence: Occurrence | null;
  teamMembers: ProjectGroupMember[];
  assignedEvaluators: EvaluationAssignedEvaluatorSummary[];
  availability: EvaluationAvailability;
  edit: EvaluationEditState | null;
  /**
   * Só apresentação ("revisar após enviar"): `enabled` = a regra vale agora; `allowed` = esta avaliação enviada pode
   * ser revisada (novo envio, sem autosave). Ausente no evento.
   */
  revision?: { enabled: boolean; allowed: boolean } | null;
  viewer: EvaluationViewer;
}
