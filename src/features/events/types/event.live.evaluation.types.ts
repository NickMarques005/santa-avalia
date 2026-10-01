import { Occurrence } from "@/shared/types/features/period/period.types";
import { FormAssignment } from "@/features/form/types/form-assignment.types";
import { FormAssignedEvaluator } from "@/features/form/types/form-assigned-evaluator.types";
import { Evaluation, EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import { DisciplineItem } from "@/features/disciplines/types/discipline.types";

// A sessão NÃO possui projetos: quem é designado a ela é o FormAssignment
// (vínculo form×projeto) via ProjectSessionAssignment (ver
// types/edit/session/event-session.types.ts). Os projetos de uma sessão são
// derivados desses vínculos (populate + dedupe) — o mesmo projeto pode
// aparecer em várias sessões, cada uma com os seus próprios vínculos, e ter
// vários vínculos na mesma sessão (um por form). Na camada live, o
// eventSessionId da designação é o id da Occurrence.

export type OccurrenceTemporalState = "ended" | "active" | "future";

// Avaliação no live é RESUMO: andamento (status/lock/datas), nunca respostas, comentário ou nota — nem para o
// organizador (privacidade do autosave, Fase 3a-1). O tipo `Evaluation` completo só existe na tela do avaliador.
export interface LiveEvaluationSummary {
  id: string;
  contextType: Evaluation["contextType"];
  eventId?: string | null;
  formId: string;
  projectId: string;
  formAssignmentId: string;
  evaluatorId: string;
  round: number;
  status: EvaluationStatus;
  scheduledAt?: string | null;
  lockedAt?: string | null;
  lockedById?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface OccurrenceEvaluatorRow {
  evaluator: FormAssignedEvaluator;
  // Avaliação da rodada mais recente; null = ainda não criada (evento não começou).
  evaluation: LiveEvaluationSummary | null;
}

export interface OccurrenceFormAssignmentGroup {
  formAssignment: FormAssignment;
  formName: string;
  evaluators: OccurrenceEvaluatorRow[];
  // pior status entre os avaliadores desse vínculo (prioridade definida no
  // helper que monta o grupo — ver useOccurrenceGrouping/mock de avaliações).
  aggregateStatus: EvaluationStatus;
}

export interface OccurrenceProjectGroup {
  projectId: string;
  projectName: string;
  // Prévia leve pra renderizar o card do projeto na aba Avaliações (thumbnail
  // + chip de disciplina) sem precisar de um fetch extra em Project — mesmos
  // dados que os cards de Projetos já exibem, só populados aqui também.
  projectImageUrl?: string | null;
  disciplines?: DisciplineItem[];
  formAssignments: OccurrenceFormAssignmentGroup[];
}

export interface OccurrenceEvaluationGroup {
  occurrence: Occurrence;
  temporalState: OccurrenceTemporalState;
  projects: OccurrenceProjectGroup[];
  // true = bucket sintético (não é uma EventSession real) agregando vínculos
  // form×projeto sem sessão designada — só existe pra sessionMode "free"
  // (designação opcional). occurrence dele cobre o EventPeriod inteiro, não
  // um slot real. Montado pelo backend (eventLiveEvaluations.helper).
  isUnassigned: boolean;
}
