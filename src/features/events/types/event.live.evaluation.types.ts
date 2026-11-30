import type { EvaluationTimer } from "@/features/evaluations/types/evaluationTimer.types";
import { Occurrence } from "@/shared/types/features/period/period.types";
import { FormAssignment } from "@/features/form/types/form-assignment.types";
import { FormAssignedEvaluator } from "@/features/form/types/form-assigned-evaluator.types";
import { Evaluation, EvaluationLockReason, EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import type { ProjectGroupMember } from "@/features/projects/types/project.types";
import type { LiveEventProjectFacets, LiveFilterTargets } from "@/features/events/types/event.live.project.types";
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
  status: EvaluationStatus;
  scheduledAt?: string | null;
  lockedAt?: string | null;
  lockedById?: string | null;
  // `form_revision` = pausada por uma revisão do formulário (liberada ao publicá-la/descartá-la).
  lockReason?: EvaluationLockReason | null;
  // Iniciada depois do fim da sessão do vínculo (respondida com atraso).
  startedLate?: boolean;
  // Descartada da consolidação (continua `completed`; o motivo fica nos resultados).
  discarded?: boolean;
  // Cronômetro do avaliador ("Tempo por avaliação"), já calculado pelo servidor.
  timer?: EvaluationTimer | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface OccurrenceEvaluatorRow {
  evaluator: FormAssignedEvaluator;
  // Avaliação deste avaliador no vínculo; null = ainda não criada (evento não começou).
  evaluation: LiveEvaluationSummary | null;
}

// Contagem de avaliações (avaliador × vínculo) de um nó. Só vem da aba Avaliações paginada, onde as linhas de um
// nó podem estar espalhadas por várias páginas — sem ela o cabeçalho mostraria só o que já foi carregado.
export interface LiveEvaluationCounts {
  total: number;
  completed: number;
  /** Finalizadas sem nota (não compareceu / não avaliado): fecham o progresso, mas não são "concluídas". */
  noGrade: number;
  overdue: number;
  inProgress: number;
}

export interface OccurrenceFormAssignmentGroup {
  formAssignment: FormAssignment;
  formName: string;
  evaluators: OccurrenceEvaluatorRow[];
  // pior status entre os avaliadores desse vínculo (prioridade definida no
  // helper que monta o grupo — ver useOccurrenceGrouping/mock de avaliações).
  aggregateStatus: EvaluationStatus;
  summary?: LiveEvaluationCounts;
}

export interface OccurrenceProjectGroup {
  projectId: string;
  projectName: string;
  // Prévia leve pra renderizar o card do projeto na aba Avaliações (thumbnail
  // + chip de disciplina) sem precisar de um fetch extra em Project — mesmos
  // dados que os cards de Projetos já exibem, só populados aqui também.
  projectImageUrl?: string | null;
  projectDescription?: string | null;
  // Equipe do projeto (sem e-mail/RA) — AvatarGroup do card da sessão.
  groupMembers?: ProjectGroupMember[];
  disciplines?: DisciplineItem[];
  formAssignments: OccurrenceFormAssignmentGroup[];
  summary?: LiveEvaluationCounts;
  // Vínculos do projeto no conjunto filtrado inteiro (aba paginada: `formAssignments` traz só os já carregados).
  formAssignmentCount?: number;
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

// ─── Aba Avaliações (paginada): GET events/:id/live/evaluations ──────────────────────────────────────────

// Seção da tela, na ordem de foco: em andamento → próximas → encerradas → sem sessão.
export type LiveBoardSection = "active" | "future" | "ended" | "unassigned";

// open = ainda respondíveis; completed = enviadas que contam na nota; discarded = descartadas da consolidação;
// notDone = o evento encerrou sem resposta (não avaliada / grupo não compareceu).
export type LiveEvaluationStatusFilter = "all" | "open" | "overdue" | "completed" | "discarded" | "notDone";

// Params prontos pra query de listagem (ver useLiveEvaluationControls). Sem escopo: a aba mostra o evento inteiro para
// quem gerencia e o backend já restringe às próprias para quem não gerencia; "minhas" tem rota própria.
export interface LiveEvaluationsQuery {
  search?: string;
  status?: Exclude<LiveEvaluationStatusFilter, "all">;
  disciplineId?: string;
  sessionIds?: string[];
  projectIds?: string[];
  evaluationId?: string;
}

// Sessão da página: só com as linhas (avaliações) desta página, mas com `summary` do conjunto inteiro.
export interface LiveBoardGroup extends OccurrenceEvaluationGroup {
  section: LiveBoardSection;
  summary: LiveEvaluationCounts;
}

export interface LiveEvaluationsPage {
  groups: LiveBoardGroup[];
  // Avaliações do conjunto já filtrado — base da paginação.
  total: number;
  page: number;
  pageSize: number;
  // Instante que o servidor usou pra classificar sessões/status; reenviado nas páginas seguintes pra manter a ordem estável.
  asOf: string;
  // Sessões por seção, já com os filtros.
  sectionCounts: Record<LiveBoardSection, number>;
  // Descrevem o que o usuário enxerga (evento inteiro ou só as próprias), não os filtros refinados.
  facets: LiveEventProjectFacets;
  // false = só enxerga as próprias avaliações.
  canViewAll: boolean;
  targets: LiveFilterTargets;
}
